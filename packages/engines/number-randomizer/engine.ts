import { NumberDelimiter, SortOrder } from './types';

export function getNumberDelimiter(delim: NumberDelimiter): string {
  switch (delim) {
    case 'comma':
      return ', ';
    case 'newline':
      return '\n';
    case 'space':
    default:
      return ' ';
  }
}

function randomInt(rangeSize: number): number {
  return Math.floor(Math.random() * rangeSize);
}

/**
 * Draws `count` whole numbers between min and max (inclusive).
 * Unique draws use a sparse Fisher–Yates shuffle, so memory and time scale with the
 * count rather than the size of the range; a range of a billion numbers is fine.
 */
export function drawRandomNumbers(
  min: number,
  max: number,
  count: number,
  allowDuplicates: boolean
): number[] {
  const lo = Math.ceil(min);
  const hi = Math.floor(max);
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo > hi || count <= 0) return [];

  const rangeSize = hi - lo + 1;
  const numbers: number[] = [];

  if (allowDuplicates) {
    for (let i = 0; i < count; i++) numbers.push(lo + randomInt(rangeSize));
    return numbers;
  }

  const actualCount = Math.min(count, rangeSize);
  // Only swapped positions are stored; every other index i holds the value i.
  const swapped = new Map<number, number>();
  for (let i = 0; i < actualCount; i++) {
    const j = i + randomInt(rangeSize - i);
    const valueAtJ = swapped.get(j) ?? j;
    swapped.set(j, swapped.get(i) ?? i);
    numbers.push(lo + valueAtJ);
  }
  return numbers;
}

export function formatNumbers(numbers: number[], sortBy: SortOrder, delimiter: NumberDelimiter): string {
  const sorted = [...numbers];
  if (sortBy === 'asc') sorted.sort((a, b) => a - b);
  else if (sortBy === 'desc') sorted.sort((a, b) => b - a);
  return sorted.join(getNumberDelimiter(delimiter));
}

export function generateRandomNumbers(
  min: number,
  max: number,
  count: number,
  allowDuplicates: boolean,
  sortBy: SortOrder,
  delimiter: NumberDelimiter
): string {
  return formatNumbers(drawRandomNumbers(min, max, count, allowDuplicates), sortBy, delimiter);
}
