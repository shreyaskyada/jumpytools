export function calculatePctOf(x: number, y: number): number {
  const res = (x / 100) * y;
  return Math.round(res * 10000) / 10000;
}

export function calculateRatio(x: number, y: number): number | null {
  if (y === 0) return null;
  const res = (x / y) * 100;
  return Math.round(res * 10000) / 10000;
}

export function calculateChange(
  x: number,
  y: number
): { result: number; isIncrease: boolean } | null {
  if (x === 0) return null;
  const diff = y - x;
  const pct = (diff / x) * 100;
  return {
    result: Math.round(Math.abs(pct) * 10000) / 10000,
    isIncrease: diff >= 0,
  };
}

export function calculateTotal(x: number, y: number): number | null {
  if (y === 0) return null;
  const res = x / (y / 100);
  return Math.round(res * 10000) / 10000;
}

export function calculateAddSubtract(
  x: number,
  y: number,
  op: 'add' | 'subtract'
): number {
  const factor = y / 100;
  const res = op === 'add' ? x * (1 + factor) : x * (1 - factor);
  return Math.round(res * 10000) / 10000;
}

/**
 * Explains why a mode cannot produce a result when its divisor is zero, or returns null.
 * Ratio and total divide by Y; percentage change divides by the starting value X.
 */
export function getZeroDivisorMessage(mode: string, x: string, y: string): string | null {
  const isZero = (v: string) => v.trim() !== '' && Number(v) === 0;
  if (mode === 'change' && isZero(x) && y.trim() !== '') {
    return 'Percentage change from 0 is undefined, because any change from zero is an infinite percentage. Use a non-zero starting value.';
  }
  if (mode === 'ratio' && isZero(y) && x.trim() !== '') {
    return 'Cannot express a value as a percentage of 0. Enter a non-zero second value.';
  }
  if (mode === 'total' && isZero(y) && x.trim() !== '') {
    return 'A value cannot be 0% of a total. Enter a non-zero percentage.';
  }
  return null;
}
