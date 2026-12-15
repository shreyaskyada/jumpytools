import {
  RegexAiExplanation,
  RegexAiSuggestion,
  RegexExampleCheck,
  RegexExplainInput,
  RegexGenerateInput,
  RegexMatch,
  RegexResult,
} from './types';
import {
  REGEX_AI_ALLOWED_FLAGS,
  REGEX_AI_MAX_EXAMPLE_LENGTH,
  REGEX_AI_MAX_EXAMPLES,
  REGEX_AI_MAX_EXPLANATION_LENGTH,
  REGEX_AI_MAX_PARTS,
  REGEX_AI_MAX_PATTERN_LENGTH,
  REGEX_AI_MAX_SAMPLE_TEXT_LENGTH,
  REGEX_AI_MAX_WARNINGS,
} from './constants';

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

// ---------------------------------------------------------------------------
// AI assist
// ---------------------------------------------------------------------------

/** Keeps only supported flags, once each, in canonical order. */
export function normalizeRegexFlags(flags: string): string {
  return [...REGEX_AI_ALLOWED_FLAGS].filter((flag) => flags.includes(flag)).join('');
}

export function buildRegexGeneratePrompt({ description }: RegexGenerateInput): string {
  return `Write a regular expression for this description.\n<description>\n${description.trim()}\n</description>`;
}

export function buildRegexExplainPrompt({ pattern, flags }: RegexExplainInput): string {
  return `Explain this regular expression.\n<pattern>${pattern}</pattern>\n<flags>${flags || '(none)'}</flags>`;
}

function asRecord(raw: unknown): Record<string, unknown> {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) {
    throw new Error('The AI returned an unexpected answer. Please try again.');
  }
  return raw as Record<string, unknown>;
}

function asString(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

function asStringList(value: unknown, maxItems: number, maxLength: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === 'string' && item.length > 0)
    .slice(0, maxItems)
    .map((item) => item.slice(0, maxLength));
}

/** Validates and normalizes the generator's output. Throws when the pattern is unusable. */
export function parseRegexSuggestion(raw: unknown): RegexAiSuggestion {
  const data = asRecord(raw);
  const pattern = typeof data.pattern === 'string' ? data.pattern : '';
  const flags = normalizeRegexFlags(typeof data.flags === 'string' ? data.flags : '');

  if (pattern.length > REGEX_AI_MAX_PATTERN_LENGTH) {
    throw new Error('The AI wrote a pattern that is too long. Try a more specific description.');
  }
  if (pattern) {
    try {
      new RegExp(pattern, flags);
    } catch {
      throw new Error('The AI wrote an invalid pattern. Please try again or rephrase the description.');
    }
  }

  return {
    pattern,
    flags: pattern ? flags : '',
    explanation: asString(data.explanation, REGEX_AI_MAX_EXPLANATION_LENGTH),
    sampleText: typeof data.sampleText === 'string' ? data.sampleText.slice(0, REGEX_AI_MAX_SAMPLE_TEXT_LENGTH) : '',
  };
}

/** Validates and normalizes the explainer's output. */
export function parseRegexExplanation(raw: unknown): RegexAiExplanation {
  const data = asRecord(raw);
  const summary = asString(data.summary, REGEX_AI_MAX_EXPLANATION_LENGTH);
  if (!summary) throw new Error('The AI returned an empty explanation. Please try again.');

  const parts = Array.isArray(data.parts)
    ? data.parts
        .map((part) => {
          const record = typeof part === 'object' && part !== null ? (part as Record<string, unknown>) : {};
          return {
            token: typeof record.token === 'string' ? record.token.slice(0, REGEX_AI_MAX_EXAMPLE_LENGTH) : '',
            meaning: asString(record.meaning, REGEX_AI_MAX_EXAMPLE_LENGTH),
          };
        })
        .filter((part) => part.token && part.meaning)
        .slice(0, REGEX_AI_MAX_PARTS)
    : [];

  return {
    summary,
    parts,
    matchExamples: asStringList(data.matchExamples, REGEX_AI_MAX_EXAMPLES, REGEX_AI_MAX_EXAMPLE_LENGTH),
    nonMatchExamples: asStringList(data.nonMatchExamples, REGEX_AI_MAX_EXAMPLES, REGEX_AI_MAX_EXAMPLE_LENGTH),
    warnings: asStringList(data.warnings, REGEX_AI_MAX_WARNINGS, REGEX_AI_MAX_EXPLANATION_LENGTH),
  };
}

/**
 * Re-tests the AI's example strings with the real RegExp engine, so the UI can
 * flag any example the AI got wrong. The g and y flags are dropped because they
 * make RegExp.test() stateful.
 */
export function checkRegexExamples(
  pattern: string,
  flags: string,
  explanation: RegexAiExplanation
): RegexExampleCheck[] {
  let regex: RegExp;
  try {
    regex = new RegExp(pattern, flags.replace(/[gy]/g, ''));
  } catch {
    return [];
  }
  const check = (text: string, expectedMatch: boolean): RegexExampleCheck => ({
    text,
    expectedMatch,
    actualMatch: regex.test(text),
  });
  return [
    ...explanation.matchExamples.map((text) => check(text, true)),
    ...explanation.nonMatchExamples.map((text) => check(text, false)),
  ];
}
