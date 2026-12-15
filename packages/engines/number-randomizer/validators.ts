import { MAX_COUNT } from './constants';

export function validateRange(min: number, max: number): boolean {
  return min <= max;
}

export interface RandomInputCheck {
  error: string | null;
  warning: string | null;
}

/** Checks the raw field values before a draw and explains anything that would be adjusted. */
export function checkRandomInput(
  minText: string,
  maxText: string,
  countText: string,
  allowDuplicates: boolean
): RandomInputCheck {
  const min = Number(minText);
  const max = Number(maxText);
  const count = Number(countText);
  if (minText.trim() === '' || maxText.trim() === '' || !Number.isFinite(min) || !Number.isFinite(max)) {
    return { error: 'Enter a minimum and a maximum.', warning: null };
  }
  if (!Number.isSafeInteger(min) || !Number.isSafeInteger(max)) {
    return { error: 'Minimum and maximum must be whole numbers.', warning: null };
  }
  if (min > max) return { error: 'Minimum must be less than or equal to maximum.', warning: null };
  if (countText.trim() === '' || !Number.isInteger(count) || count < 1) {
    return { error: 'Enter how many numbers to generate (at least 1).', warning: null };
  }
  if (count > MAX_COUNT) {
    return { error: `You can generate up to ${MAX_COUNT.toLocaleString()} numbers at a time.`, warning: null };
  }
  const rangeSize = max - min + 1;
  if (!allowDuplicates && count > rangeSize) {
    return {
      error: null,
      warning: `Only ${rangeSize.toLocaleString()} unique numbers exist between ${min} and ${max}, so all of them are returned.`,
    };
  }
  return { error: null, warning: null };
}
