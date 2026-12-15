// Letters from any script (José, Zoë, प्रिया, 李), plus the spaces, hyphens, apostrophes and
// periods that real names use (Mary-Jane, O'Brien, J. R.). At least one letter is required.
const NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s'’.-]*$/u;

export function validateName(name: string): boolean {
  if (!name) return false;
  const trimmed = name.trim();
  const length = Array.from(trimmed).length;
  return length > 0 && length <= 50 && NAME_PATTERN.test(trimmed);
}
