import { marked } from 'marked';

// Raw HTML is allowed in Markdown, so the compiled output is passed through an
// allowlist: every permitted tag is rebuilt from vetted attributes and anything
// else is escaped. This keeps the preview free of scripts, event handlers,
// embedded frames and javascript: URLs.
const ALLOWED_TAGS = new Set([
  'a', 'abbr', 'b', 'blockquote', 'br', 'code', 'dd', 'del', 'details', 'div', 'dl', 'dt',
  'em', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr', 'i', 'img', 'input', 'ins', 'kbd', 'li',
  'mark', 'ol', 'p', 'pre', 'q', 's', 'samp', 'small', 'span', 'strong', 'sub', 'summary',
  'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul',
]);

// Elements whose contents must be dropped along with the tags themselves.
const DROP_WITH_CONTENT = new Set([
  'script', 'style', 'iframe', 'object', 'embed', 'noscript', 'template', 'textarea',
  'title', 'xmp', 'noembed', 'noframes', 'frameset', 'frame', 'svg', 'math',
]);

const ALLOWED_ATTRS: Record<string, string[]> = {
  '*': ['title', 'lang', 'dir'],
  a: ['href', 'name'],
  img: ['src', 'alt', 'width', 'height'],
  ol: ['start'],
  td: ['align', 'colspan', 'rowspan'],
  th: ['align', 'colspan', 'rowspan'],
  input: ['type', 'checked', 'disabled'],
  code: ['class'],
};

const URL_ATTRS = new Set(['href', 'src']);
const SAFE_URL = /^(https?:|mailto:|tel:|#|\/|\.\/|\.\.\/|[^:]*$)/i;
const SAFE_IMAGE_DATA_URL = /^data:image\/(png|jpe?g|gif|webp|bmp);base64,/i;

const TAG_PATTERN = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*(\/?)>/g;
const ATTR_PATTERN = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-f]+);?/gi, (_, hex: string) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);?/g, (_, dec: string) => String.fromCodePoint(parseInt(dec, 10)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function isSafeUrl(attr: string, raw: string): boolean {
  // Strip whitespace and control characters browsers ignore inside a scheme.
  // eslint-disable-next-line no-control-regex
  const url = decodeEntities(raw).replace(/[\u0000- \u007f-\u009f]/g, '');
  if (attr === 'src' && SAFE_IMAGE_DATA_URL.test(url)) return true;
  return SAFE_URL.test(url);
}

function buildTag(tag: string, attrSource: string): string {
  const allowed = [...(ALLOWED_ATTRS['*'] ?? []), ...(ALLOWED_ATTRS[tag] ?? [])];
  const attrs: string[] = [];
  for (const match of attrSource.matchAll(ATTR_PATTERN)) {
    const name = (match[1] ?? '').toLowerCase();
    if (!allowed.includes(name)) continue;
    const value = match[2] ?? match[3] ?? match[4];
    if (value === undefined) {
      attrs.push(name);
      continue;
    }
    if (URL_ATTRS.has(name) && !isSafeUrl(name, value)) continue;
    if (tag === 'input' && name === 'type' && value.toLowerCase() !== 'checkbox') return '';
    if (tag === 'code' && name === 'class' && !/^language-[\w-]+$/.test(value)) continue;
    attrs.push(`${name}="${escapeHtml(decodeEntities(value))}"`);
  }
  if (tag === 'input' && !attrs.includes('type="checkbox"')) return '';
  if (tag === 'a') attrs.push('rel="noopener noreferrer nofollow"');
  return `<${tag}${attrs.length ? ' ' + attrs.join(' ') : ''}>`;
}

export function sanitizeHtml(html: string): string {
  let output = '';
  let lastIndex = 0;
  let dropUntil: string | null = null;

  for (const match of html.matchAll(TAG_PATTERN)) {
    const index = match.index ?? 0;
    const [full, closing, rawTag = '', attrSource = ''] = match;
    const tag = rawTag.toLowerCase();

    if (dropUntil) {
      if (closing && tag === dropUntil) dropUntil = null;
      lastIndex = index + full.length;
      continue;
    }

    output += html.slice(lastIndex, index).replace(/</g, '&lt;');
    lastIndex = index + full.length;

    if (full.startsWith('<!--')) continue;
    if (DROP_WITH_CONTENT.has(tag)) {
      if (!closing) dropUntil = tag;
      continue;
    }
    if (!ALLOWED_TAGS.has(tag)) {
      output += escapeHtml(full);
      continue;
    }
    output += closing ? `</${tag}>` : buildTag(tag, attrSource);
  }

  if (!dropUntil) output += html.slice(lastIndex).replace(/</g, '&lt;');
  return output;
}

export function parseMarkdownToHtml(markdown: string): string {
  if (!markdown) return '';
  try {
    return sanitizeHtml(marked.parse(markdown) as string);
  } catch (err) {
    return `<p class="text-destructive font-mono">Error compiling Markdown: ${escapeHtml((err as Error).message)}</p>`;
  }
}
