import { RegexMatch, RegexResult } from './types';

export function testRegex(
  pattern: string,
  flags: string,
  testString: string
): RegexResult {
  if (!pattern) {
    return {
      matches: [],
      isValid: true,
      error: null,
      matchCount: 0,
      executionTimeMs: 0,
    };
  }

  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags);
  } catch (e) {
    return {
      matches: [],
      isValid: false,
      error: e instanceof Error ? e.message : 'Invalid regular expression',
      matchCount: 0,
      executionTimeMs: 0,
    };
  }

  const startTime = performance.now();
  const matches: RegexMatch[] = [];

  if (flags.includes('g')) {
    let match: RegExpExecArray | null;
    let safetyCounter = 0;
    const maxMatches = 10000;

    while ((match = regex.exec(testString)) !== null && safetyCounter < maxMatches) {
      matches.push(buildMatch(match));
      // Prevent infinite loops on zero-length matches
      if (match[0].length === 0) {
        regex.lastIndex++;
      }
      safetyCounter++;
    }
  } else {
    const match = regex.exec(testString);
    if (match) {
      matches.push(buildMatch(match));
    }
  }

  const executionTimeMs = Math.round((performance.now() - startTime) * 100) / 100;

  return {
    matches,
    isValid: true,
    error: null,
    matchCount: matches.length,
    executionTimeMs,
  };
}

function buildMatch(match: RegExpExecArray): RegexMatch {
  const groups: { name: string | null; value: string }[] = [];

  // Numbered capture groups (skip index 0 which is the full match)
  for (let i = 1; i < match.length; i++) {
    if (match[i] !== undefined) {
      groups.push({ name: null, value: match[i]! });
    }
  }

  // Named capture groups
  if (match.groups) {
    for (const [name, value] of Object.entries(match.groups)) {
      if (value !== undefined) {
        // Check if this named group is already added as a numbered group
        const existingIndex = groups.findIndex(
          (g) => g.name === null && g.value === value
        );
        if (existingIndex !== -1) {
          groups[existingIndex]!.name = name;
        } else {
          groups.push({ name, value });
        }
      }
    }
  }

  return {
    fullMatch: match[0],
    index: match.index,
    endIndex: match.index + match[0].length,
    groups,
  };
}

export function getRegexExplanation(pattern: string): string[] {
  if (!pattern) return [];

  const explanations: string[] = [];
  const seen = new Set<string>();

  let i = 0;
  while (i < pattern.length) {
    const remaining = pattern.slice(i);

    // Check for escape sequences first
    if (remaining.startsWith('\\') && remaining.length > 1) {
      const twoChar = remaining.slice(0, 2);
      const explanation = getTokenExplanation(twoChar);
      if (explanation && !seen.has(explanation)) {
        seen.add(explanation);
        explanations.push(explanation);
      }
      i += 2;
      continue;
    }

    // Check for multi-character tokens like (?:, (?=, etc.
    if (remaining.startsWith('(?:') || remaining.startsWith('(?=') || remaining.startsWith('(?!') || remaining.startsWith('(?<=') || remaining.startsWith('(?<!')) {
      let token = '';
      if (remaining.startsWith('(?<=')) token = '(?<=';
      else if (remaining.startsWith('(?<!')) token = '(?<!';
      else token = remaining.slice(0, 3);

      const explanation = getTokenExplanation(token);
      if (explanation && !seen.has(explanation)) {
        seen.add(explanation);
        explanations.push(explanation);
      }
      i += token.length;
      continue;
    }

    // Named capture group (?<name>
    if (remaining.startsWith('(?<') && !remaining.startsWith('(?<=') && !remaining.startsWith('(?<!')) {
      const explanation = '(?<name>...) — Named capture group';
      if (!seen.has(explanation)) {
        seen.add(explanation);
        explanations.push(explanation);
      }
      // Skip to the closing >
      const closeAngle = remaining.indexOf('>');
      i += closeAngle >= 0 ? closeAngle + 1 : 3;
      continue;
    }

    // Check for [^
    if (remaining.startsWith('[^')) {
      const explanation = '[^ — Negated character class (matches anything NOT in the set)';
      if (!seen.has(explanation)) {
        seen.add(explanation);
        explanations.push(explanation);
      }
      i += 2;
      continue;
    }

    // Single character tokens
    const singleChar = remaining[0]!;
    const explanation = getTokenExplanation(singleChar);
    if (explanation && !seen.has(explanation)) {
      seen.add(explanation);
      explanations.push(explanation);
    }
    i++;
  }

  return explanations;
}

function getTokenExplanation(token: string): string | null {
  const map: Record<string, string> = {
    '\\d': '\\d — Matches any digit (0-9)',
    '\\D': '\\D — Matches any non-digit character',
    '\\w': '\\w — Matches any word character (a-z, A-Z, 0-9, _)',
    '\\W': '\\W — Matches any non-word character',
    '\\s': '\\s — Matches any whitespace character (space, tab, newline)',
    '\\S': '\\S — Matches any non-whitespace character',
    '\\b': '\\b — Matches a word boundary',
    '\\B': '\\B — Matches a non-word boundary',
    '\\n': '\\n — Matches a newline character',
    '\\t': '\\t — Matches a tab character',
    '\\r': '\\r — Matches a carriage return',
    '\\.': '\\. — Matches a literal dot character',
    '\\\\': '\\\\ — Matches a literal backslash',
    '^': '^ — Matches the start of a string (or line in multiline mode)',
    '$': '$ — Matches the end of a string (or line in multiline mode)',
    '.': '. — Matches any character except newline',
    '*': '* — Matches 0 or more of the preceding token',
    '+': '+ — Matches 1 or more of the preceding token',
    '?': '? — Matches 0 or 1 of the preceding token (optional)',
    '|': '| — Alternation: matches the expression before or after the pipe',
    '(?:': '(?:...) — Non-capturing group',
    '(?=': '(?=...) — Positive lookahead',
    '(?!': '(?!...) — Negative lookahead',
    '(?<=': '(?<=...) — Positive lookbehind',
    '(?<!': '(?<!...) — Negative lookbehind',
    '(': '( — Start of a capturing group',
    ')': ') — End of a capturing group',
    '[^': '[^ — Negated character class (matches anything NOT in the set)',
    '[': '[ — Start of a character class (matches any one character in the set)',
    ']': '] — End of a character class',
    '{': '{ — Start of a quantifier (e.g., {2,5} means 2 to 5 repetitions)',
    '}': '} — End of a quantifier',
  };

  return map[token] ?? null;
}
