export function checkDuplicateKeys(jsonStr: string): string | null {
  try {
    let index = 0;

    function skipWhitespace() {
      while (index < jsonStr.length && /\s/.test(jsonStr.charAt(index))) {
        index++;
      }
    }

    function parseValue(visitedKeysStack: Set<string>[]): void {
      skipWhitespace();
      if (index >= jsonStr.length) return;

      const char = jsonStr.charAt(index);
      if (char === '{') {
        index++; // skip '{'
        const currentKeys = new Set<string>();
        visitedKeysStack.push(currentKeys);

        while (true) {
          skipWhitespace();
          if (index >= jsonStr.length) {
            throw new Error('Unterminated object');
          }
          if (jsonStr.charAt(index) === '}') {
            index++;
            visitedKeysStack.pop();
            break;
          }
          
          const key = parseString();
          skipWhitespace();
          if (jsonStr.charAt(index) !== ':') {
            throw new Error('Expected ":" after key');
          }
          index++; // skip ':'
          
          if (currentKeys.has(key)) {
            throw new Error(`Duplicate key "${key}" found`);
          }
          currentKeys.add(key);

          parseValue(visitedKeysStack);
          skipWhitespace();

          if (jsonStr.charAt(index) === ',') {
            index++; // skip ','
          } else if (jsonStr.charAt(index) !== '}') {
            throw new Error('Expected "," or "}"');
          }
        }
      } else if (char === '[') {
        index++; // skip '['
        while (true) {
          skipWhitespace();
          if (index >= jsonStr.length) {
            throw new Error('Unterminated array');
          }
          if (jsonStr.charAt(index) === ']') {
            index++;
            break;
          }
          parseValue(visitedKeysStack);
          skipWhitespace();
          if (jsonStr.charAt(index) === ',') {
            index++;
          } else if (jsonStr.charAt(index) !== ']') {
            throw new Error('Expected "," or "]"');
          }
        }
      } else if (char === '"') {
        parseString();
      } else {
        while (index < jsonStr.length && !/[{}[\]\s,:]/.test(jsonStr.charAt(index))) {
          index++;
        }
      }
    }

    function parseString(): string {
      if (jsonStr.charAt(index) !== '"') {
        throw new Error('Expected string');
      }
      index++; // skip opening quote
      const start = index;
      while (index < jsonStr.length) {
        if (jsonStr.charAt(index) === '\\') {
          index += 2; // skip escape sequence
        } else if (jsonStr.charAt(index) === '"') {
          const str = jsonStr.slice(start, index);
          index++; // skip closing quote
          return str;
        } else {
          index++;
        }
      }
      throw new Error('Unterminated string');
    }

    parseValue([]);
    return null;
  } catch (err: unknown) {
    return err instanceof Error ? err.message : String(err);
  }
}

/**
 * Re-indents JSON text token by token instead of round-tripping through JSON.parse and
 * JSON.stringify. Numbers and strings are copied exactly as written, so values such as
 * 12345678901234567890 or 1.0e2 are never rounded or rewritten. Input must be valid JSON.
 */
function reformatJson(input: string, indent: string, pretty: boolean): string {
  let out = '';
  let depth = 0;
  let i = 0;
  const newline = () => (pretty ? '\n' + indent.repeat(depth) : '');

  while (i < input.length) {
    const ch = input[i] as string;

    if (ch === '"') {
      let j = i + 1;
      while (j < input.length && input[j] !== '"') j += input[j] === '\\' ? 2 : 1;
      out += input.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (ch === '{' || ch === '[') {
      // Keep empty containers compact: {} and []
      let j = i + 1;
      while (j < input.length && /\s/.test(input[j] as string)) j++;
      const close = ch === '{' ? '}' : ']';
      if (input[j] === close) {
        out += ch + close;
        i = j + 1;
        continue;
      }
      depth++;
      out += ch + newline();
    } else if (ch === '}' || ch === ']') {
      depth--;
      out += newline() + ch;
    } else if (ch === ',') {
      out += ',' + newline();
    } else if (ch === ':') {
      out += pretty ? ': ' : ':';
    } else if (!/\s/.test(ch)) {
      // Number or literal (true/false/null): copy the whole token verbatim
      let j = i;
      while (j < input.length && !/[\s,\]}:]/.test(input[j] as string)) j++;
      out += input.slice(i, j);
      i = j;
      continue;
    }
    i++;
  }
  return out;
}

export function prettifyJson(input: string, spaces: number | 'tab'): string {
  try {
    JSON.parse(input);
  } catch {
    throw new Error('Invalid JSON');
  }
  return reformatJson(input, spaces === 'tab' ? '\t' : ' '.repeat(spaces), true);
}

export function minifyJson(input: string): string {
  try {
    JSON.parse(input);
  } catch {
    throw new Error('Invalid JSON');
  }
  return reformatJson(input, '', false);
}

export function parseJsonError(input: string): string | null {
  if (!input.trim()) return null;
  try {
    JSON.parse(input);
    
    // Check for duplicate keys
    const duplicateKeyError = checkDuplicateKeys(input);
    if (duplicateKeyError) {
      return duplicateKeyError;
    }
    
    return null;
  } catch (error) {
    if (error instanceof Error) {
      return error.message;
    }
    return 'Invalid JSON';
  }
}

/**
 * A JSON number whose exact text cannot be represented by a JavaScript number
 * (e.g. 12345678901234567890 or 0.1000000000000000055511). Keeps the original digits for display.
 */
export class RawJsonNumber {
  readonly raw: string;
  constructor(raw: string) {
    this.raw = raw;
  }
  toString(): string {
    return this.raw;
  }
}

// JSON.parse passes the original source text to revivers in modern browsers; use it to keep
// numbers that would otherwise be rounded. Older engines simply get the parsed number.
function preserveNumberPrecision(this: unknown, _key: string, value: unknown, context?: { source?: string }): unknown {
  if (typeof value === 'number' && context?.source !== undefined) {
    const source = context.source;
    if (Number.isInteger(value) ? !Number.isSafeInteger(value) : String(value) !== source.replace(/^-?0+(?=\d)/, '')) {
      return new RawJsonNumber(source);
    }
  }
  return value;
}

export function parseJsonSafely(input: string): unknown | null {
  if (!input.trim()) return null;
  try {
    if (checkDuplicateKeys(input) !== null) {
      return null;
    }
    return JSON.parse(input, preserveNumberPrecision as (key: string, value: unknown) => unknown);
  } catch {
    return null;
  }
}

export function getJsonStats(input: string, parsed: unknown): { size: number; rootType: string } | null {
  if (!input.trim() || parsed === null) return null;
  return {
    size: new Blob([input]).size,
    rootType: Array.isArray(parsed)
      ? 'Array'
      : parsed instanceof RawJsonNumber
        ? 'number'
        : typeof parsed === 'object' && parsed !== null
          ? 'Object'
          : typeof parsed
  };
}
