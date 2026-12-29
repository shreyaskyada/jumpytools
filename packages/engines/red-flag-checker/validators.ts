import { MAX_INPUT_LENGTH } from './constants';

export function validateBehaviorInput(input: string): string | null {
  const trimmed = input.trim();
  if (trimmed.length === 0) return 'Describe a behavior first, e.g. “checks my phone”.';
  if (trimmed.length < 3) return 'Add a few more words so we can match it.';
  if (trimmed.length > MAX_INPUT_LENGTH) return `Keep it under ${MAX_INPUT_LENGTH} characters.`;
  return null;
}
