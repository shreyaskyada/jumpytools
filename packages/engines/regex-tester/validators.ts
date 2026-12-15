import {
  REGEX_AI_ALLOWED_FLAGS,
  REGEX_AI_MAX_DESCRIPTION_LENGTH,
  REGEX_AI_MAX_PATTERN_LENGTH,
  REGEX_AI_MIN_DESCRIPTION_LENGTH,
} from './constants';

export function isValidRegexPattern(pattern: string): boolean {
  if (!pattern) return false;
  try {
    new RegExp(pattern);
    return true;
  } catch {
    return false;
  }
}

/** True when `flags` only uses flags the tester supports, each at most once. */
export function isAllowedRegexFlags(flags: string): boolean {
  return [...flags].every((flag, i) => REGEX_AI_ALLOWED_FLAGS.includes(flag) && flags.indexOf(flag) === i);
}

function field(input: unknown, key: string): unknown {
  return typeof input === 'object' && input !== null ? (input as Record<string, unknown>)[key] : undefined;
}

/** Validates input for the AI generator. Returns an error message, or null when valid. */
export function validateRegexGenerateInput(input: unknown): string | null {
  const description = field(input, 'description');
  if (typeof description !== 'string') return 'Describe the text you want to match.';
  const length = description.trim().length;
  if (length < REGEX_AI_MIN_DESCRIPTION_LENGTH) return 'Describe the text you want to match in a few words.';
  if (length > REGEX_AI_MAX_DESCRIPTION_LENGTH) {
    return `Keep the description under ${REGEX_AI_MAX_DESCRIPTION_LENGTH} characters.`;
  }
  return null;
}

/** Validates input for the AI explainer. Returns an error message, or null when valid. */
export function validateRegexExplainInput(input: unknown): string | null {
  const pattern = field(input, 'pattern');
  const flags = field(input, 'flags');
  if (typeof pattern !== 'string' || !pattern) return 'Enter a pattern to explain.';
  if (pattern.length > REGEX_AI_MAX_PATTERN_LENGTH) {
    return `Patterns longer than ${REGEX_AI_MAX_PATTERN_LENGTH} characters can't be explained.`;
  }
  if (typeof flags !== 'string' || !isAllowedRegexFlags(flags)) return 'Unsupported regex flags.';
  try {
    new RegExp(pattern, flags);
  } catch {
    return 'Fix the pattern first; it is not a valid regular expression.';
  }
  return null;
}
