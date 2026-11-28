import { PasswordGeneratorOptions, PasswordStrength } from './types';
import {
  CHARSET_LOWERCASE,
  CHARSET_UPPERCASE,
  CHARSET_NUMBERS,
  CHARSET_SYMBOLS,
  DEFAULT_LENGTH,
  MIN_LENGTH,
  MAX_LENGTH,
} from './constants';

type CryptoLike = { getRandomValues?: (array: Uint32Array) => Uint32Array };

/**
 * Returns a uniformly distributed integer in [0, max) using the Web Crypto CSPRNG.
 * Rejection sampling avoids modulo bias. Falls back to Math.random only where
 * crypto.getRandomValues is unavailable (e.g. some React Native runtimes).
 */
export function secureRandomInt(max: number): number {
  const c = (globalThis as { crypto?: CryptoLike }).crypto;
  if (!c || typeof c.getRandomValues !== 'function') {
    return Math.floor(Math.random() * max);
  }
  const limit = Math.floor(0x100000000 / max) * max;
  const buf = new Uint32Array(1);
  let value: number;
  do {
    c.getRandomValues(buf);
    value = buf[0]!;
  } while (value >= limit);
  return value % max;
}

/** Keeps a requested length inside the supported range; non-numbers fall back to the default. */
export function clampLength(length: number): number {
  if (!Number.isFinite(length)) return DEFAULT_LENGTH;
  return Math.min(MAX_LENGTH, Math.max(MIN_LENGTH, Math.round(length)));
}

export function generatePassword(requested: PasswordGeneratorOptions): string {
  // Never produce a password outside the supported range, even while a field is mid-edit
  const options = { ...requested, length: clampLength(requested.length) };
  let charset = '';
  if (options.includeLowercase) charset += CHARSET_LOWERCASE;
  if (options.includeUppercase) charset += CHARSET_UPPERCASE;
  if (options.includeNumbers) charset += CHARSET_NUMBERS;
  if (options.includeSymbols) charset += CHARSET_SYMBOLS;

  if (charset === '') {
    return '';
  }

  const mandatoryChars: string[] = [];
  if (options.includeLowercase) {
    mandatoryChars.push(CHARSET_LOWERCASE[secureRandomInt(CHARSET_LOWERCASE.length)]!);
  }
  if (options.includeUppercase) {
    mandatoryChars.push(CHARSET_UPPERCASE[secureRandomInt(CHARSET_UPPERCASE.length)]!);
  }
  if (options.includeNumbers) {
    mandatoryChars.push(CHARSET_NUMBERS[secureRandomInt(CHARSET_NUMBERS.length)]!);
  }
  if (options.includeSymbols) {
    mandatoryChars.push(CHARSET_SYMBOLS[secureRandomInt(CHARSET_SYMBOLS.length)]!);
  }

  // Shuffle mandatory characters
  for (let i = mandatoryChars.length - 1; i > 0; i--) {
    const j = secureRandomInt(i + 1);
    const temp = mandatoryChars[i];
    mandatoryChars[i] = mandatoryChars[j]!;
    mandatoryChars[j] = temp!;
  }

  let newPassword = '';
  // Fill the remaining length
  const remainingLength = Math.max(0, options.length - mandatoryChars.length);
  for (let i = 0; i < remainingLength; i++) {
    newPassword += charset[secureRandomInt(charset.length)];
  }

  // Insert mandatory characters randomly
  for (const char of mandatoryChars) {
    const insertAt = secureRandomInt(newPassword.length + 1);
    newPassword = newPassword.slice(0, insertAt) + char + newPassword.slice(insertAt);
  }

  return newPassword.slice(0, options.length);
}

export function calculateStrength(password: string): PasswordStrength {
  if (!password) {
    return {
      score: 0,
      label: '',
      color: '',
    };
  }

  let score = 0;
  if (password.length > 8) score += 1;
  if (password.length >= 12) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password) && /[^A-Za-z0-9]/.test(password)) score += 1;
  if (password.length >= 16 && (/[A-Z]/.test(password) || /[^A-Za-z0-9]/.test(password))) score += 1;

  score = Math.min(4, score);

  let label = '';
  let color = '';

  switch (score) {
    case 0:
    case 1:
      label = 'Weak';
      color = 'bg-red-500';
      break;
    case 2:
      label = 'Fair';
      color = 'bg-amber-500';
      break;
    case 3:
      label = 'Good';
      color = 'bg-blue-500';
      break;
    case 4:
      label = 'Strong';
      color = 'bg-emerald-500';
      break;
    default:
      break;
  }

  return {
    score,
    label,
    color,
  };
}
