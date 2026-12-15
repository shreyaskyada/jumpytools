// Case Transformations
export const toUpperCase = (str: string) => str.toUpperCase();
export const toLowerCase = (str: string) => str.toLowerCase();

// A "word" for Title Case: letters/digits, keeping apostrophes inside words (it's, O'Brien).
const TITLE_WORD = /[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu;

export const toTitleCase = (str: string) => {
  return str.replace(TITLE_WORD, (txt) => txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase());
};

export const toSentenceCase = (str: string) => {
  return str
    .split('\n')
    .map((line) => {
      if (!line.trim()) return line;
      const lower = line.toLowerCase();
      return lower.replace(/(^\s*|[.!?]\s+)(\p{Ll})/gu, (m, p1, p2) => p1 + (p2 ? p2.toUpperCase() : ''));
    })
    .join('\n');
};

/**
 * Splits a line into words for programming-style cases. Understands spaces, punctuation,
 * snake_case, kebab-case and camelCase/PascalCase boundaries ("XMLHttpRequest" → XML, Http, Request).
 * Apostrophes are dropped so "it's" stays one word.
 */
export const splitWords = (line: string): string[] => {
  return line
    .replace(/['’]/g, '')
    .replace(/(\p{Ll}|\p{N})(\p{Lu})/gu, '$1 $2')
    .replace(/(\p{Lu}+)(\p{Lu}\p{Ll})/gu, '$1 $2')
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean);
};

const capitalize = (word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();

const mapLines = (str: string, fn: (words: string[]) => string) =>
  str
    .split('\n')
    .map((line) => (line.trim() ? fn(splitWords(line)) : line))
    .join('\n');

export const toCamelCase = (str: string) =>
  mapLines(str, (words) => words.map((w, i) => (i === 0 ? w.toLowerCase() : capitalize(w))).join(''));

export const toPascalCase = (str: string) => mapLines(str, (words) => words.map(capitalize).join(''));

export const toSnakeCase = (str: string) =>
  mapLines(str, (words) => words.map((w) => w.toLowerCase()).join('_'));

export const toKebabCase = (str: string) =>
  mapLines(str, (words) => words.map((w) => w.toLowerCase()).join('-'));

export const toAlternatingCase = (str: string) => {
  const chars = str.split('');
  let upper = true;
  for (let i = 0; i < chars.length; i++) {
    const c = chars[i];
    if (c !== undefined && /\p{L}/u.test(c)) {
      chars[i] = upper ? c.toLowerCase() : c.toUpperCase();
      upper = !upper;
    }
  }
  return chars.join('');
};

export const toInverseCase = (str: string) => {
  return str
    .split('')
    .map((c) => (c === c.toUpperCase() ? c.toLowerCase() : c.toUpperCase()))
    .join('');
};

// Cleanups
export const collapseSpaces = (str: string) => {
  return str
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n');
};

export const removeEmptyLines = (str: string) => {
  return str
    .split('\n')
    .filter((line) => line.trim().length > 0)
    .join('\n');
};

export const removeDuplicateLines = (str: string) => {
  const lines = str.split('\n');
  return Array.from(new Set(lines)).join('\n');
};

const HTML_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
};

/**
 * Removes HTML markup while keeping the visible text. Only real tags are removed, so plain
 * text such as "5 < 6 and 7 > 3" is preserved; script/style contents and comments are dropped.
 */
export const stripHtml = (str: string) => {
  return str
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\/?[a-zA-Z][\w:-]*(?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*\s*\/?>/g, '')
    .replace(/&(?:amp|lt|gt|quot|apos|nbsp|#39);/g, (entity) => HTML_ENTITIES[entity] ?? entity);
};
