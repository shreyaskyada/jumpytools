import type { TimestampUnit } from './types';

export function getRelativeTime(epochMs: number): string {
  const diff = epochMs - Date.now();
  const absDiff = Math.abs(diff);
  const seconds = Math.floor(absDiff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  const prefix = diff < 0 ? '' : 'in ';
  const suffix = diff < 0 ? ' ago' : '';

  if (seconds < 5) return 'just now';
  if (seconds < 60) return `${prefix}${seconds} second${seconds === 1 ? '' : 's'}${suffix}`;
  if (minutes < 60) return `${prefix}${minutes} minute${minutes === 1 ? '' : 's'}${suffix}`;
  if (hours < 24) return `${prefix}${hours} hour${hours === 1 ? '' : 's'}${suffix}`;
  if (days < 30) return `${prefix}${days} day${days === 1 ? '' : 's'}${suffix}`;
  const months = Math.floor(days / 30.4375);
  if (months < 12) return `${prefix}${months} month${months === 1 ? '' : 's'}${suffix}`;
  const years = Math.floor(days / 365.25);
  return `${prefix}${years} year${years === 1 ? '' : 's'}${suffix}`;
}

export function getLocalDateTimeString(): string {
  const tzoffset = new Date().getTimezoneOffset() * 60000;
  return new Date(Date.now() - tzoffset).toISOString().slice(0, 16);
}

export const UNIT_LABELS: Record<TimestampUnit, string> = {
  seconds: 'Seconds',
  ms: 'Milliseconds',
  us: 'Microseconds',
  ns: 'Nanoseconds',
};

const UNIT_TO_MS: Record<TimestampUnit, number> = { seconds: 1000, ms: 1, us: 1e-3, ns: 1e-6 };

/**
 * Guesses the unit of an epoch timestamp from its magnitude. Current dates are ~1.7e9 in
 * seconds, ~1.7e12 in milliseconds, ~1.7e15 in microseconds and ~1.7e18 in nanoseconds,
 * so each unit owns three orders of magnitude.
 */
export function detectTimestampUnit(value: number): TimestampUnit {
  const abs = Math.abs(value);
  if (abs < 1e11) return 'seconds';
  if (abs < 1e14) return 'ms';
  if (abs < 1e17) return 'us';
  return 'ns';
}

export function timestampToMs(value: number, unit: TimestampUnit): number {
  return value * UNIT_TO_MS[unit];
}
