// Server-only: reads guide markdown from disk at build time.
import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import { guides, getGuideMeta, type GuideMeta } from '@/config/guides';

const GUIDES_DIR = path.join(process.cwd(), 'content', 'guides');
const WORDS_PER_MINUTE = 220;

export interface TocEntry {
  id: string;
  text: string;
}

export interface Guide extends GuideMeta {
  html: string;
  toc: TocEntry[];
  readingMinutes: number;
  wordCount: number;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/&[a-z]+;|&#\d+;/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
}

function renderMarkdown(markdown: string): { html: string; toc: TocEntry[] } {
  const toc: TocEntry[] = [];
  const used = new Set<string>();
  const marked = new Marked({ gfm: true });

  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const text = stripTags(inner);
        let id = slugifyHeading(text);
        while (used.has(id)) id = `${id}-x`;
        used.add(id);
        if (depth === 2) toc.push({ id, text });
        // Article <h1> is rendered by the page; markdown starts at h2.
        const level = Math.max(depth, 2);
        return `<h${level} id="${id}"><a class="heading-anchor" href="#${id}" aria-label="Link to this section">#</a>${inner}</h${level}>\n`;
      },
      link({ href, title, tokens }) {
        const inner = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const titleAttr = title ? ` title="${title}"` : '';
        const rel = external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${href}"${titleAttr}${rel}>${inner}</a>`;
      },
      table(token) {
        // Wrap tables so they scroll horizontally on small screens instead of overflowing the page.
        const header = token.header.map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`).join('');
        const rows = token.rows
          .map((row) => `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join('')}</tr>`)
          .join('');
        return `<div class="table-wrap"><table><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table></div>\n`;
      },
    },
  });

  const html = marked.parse(markdown, { async: false }) as string;
  return { html, toc };
}

export function getGuide(slug: string): Guide | null {
  const meta = getGuideMeta(slug);
  if (!meta) return null;
  const file = path.join(GUIDES_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const markdown = fs.readFileSync(file, 'utf8');
  const { html, toc } = renderMarkdown(markdown);
  const wordCount = stripTags(html).split(/\s+/).filter(Boolean).length;
  return {
    ...meta,
    html,
    toc,
    wordCount,
    readingMinutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)),
  };
}

export function getAllGuides(): Guide[] {
  return guides
    .map((g) => getGuide(g.slug))
    .filter((g): g is Guide => g !== null)
    .sort((a, b) => b.updated.localeCompare(a.updated));
}

export function formatGuideDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
