export const hexToRgb = (hex: string) => {
  const normalized = parseHex(hex);
  const result = normalized ? /^#([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized) : null;
  return result
    ? {
        r: parseInt(result[1] || '0', 16),
        g: parseInt(result[2] || '0', 16),
        b: parseInt(result[3] || '0', 16),
      }
    : { r: 0, g: 0, b: 0 };
};

export const rgbToHex = (r: number, g: number, b: number) => {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
};

export const rgbToHsl = (r: number, g: number, b: number) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s: Math.round(s * 100), l: Math.round(l * 100) };
};

export const hslToRgb = (h: number, s: number, l: number) => {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return {
    r: Math.round(255 * f(0)),
    g: Math.round(255 * f(8)),
    b: Math.round(255 * f(4)),
  };
};

export const rgbToCmyk = (r: number, g: number, b: number) => {
  let c = 1 - r / 255;
  let m = 1 - g / 255;
  let y = 1 - b / 255;
  let k = Math.min(c, Math.min(m, y));

  if (k === 1) {
    return { c: 0, m: 0, y: 0, k: 100 };
  }

  c = Math.round(((c - k) / (1 - k)) * 100);
  m = Math.round(((m - k) / (1 - k)) * 100);
  y = Math.round(((y - k) / (1 - k)) * 100);
  k = Math.round(k * 100);

  return { c, m, y, k };
};

export const formatRgb = (rgb: { r: number; g: number; b: number }) =>
  `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;

export const formatHsl = (hsl: { h: number; s: number; l: number }) =>
  `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;

export const formatCmyk = (cmyk: { c: number; m: number; y: number; k: number }) =>
  `cmyk(${cmyk.c}%, ${cmyk.m}%, ${cmyk.y}%, ${cmyk.k}%)`;

export const cmykToRgb = (c: number, m: number, y: number, k: number) => ({
  r: Math.round(255 * (1 - c / 100) * (1 - k / 100)),
  g: Math.round(255 * (1 - m / 100) * (1 - k / 100)),
  b: Math.round(255 * (1 - y / 100) * (1 - k / 100)),
});

// CSS basic color keywords, so typing a plain name like "red" works.
const NAMED_COLORS: Record<string, string> = {
  black: '#000000', silver: '#C0C0C0', gray: '#808080', grey: '#808080', white: '#FFFFFF',
  maroon: '#800000', red: '#FF0000', purple: '#800080', fuchsia: '#FF00FF', magenta: '#FF00FF',
  green: '#008000', lime: '#00FF00', olive: '#808000', yellow: '#FFFF00', navy: '#000080',
  blue: '#0000FF', teal: '#008080', aqua: '#00FFFF', cyan: '#00FFFF', orange: '#FFA500',
};

/**
 * Normalizes a HEX value (or CSS color name) to "#RRGGBB".
 * Accepts 3, 4, 6 and 8 digit forms with or without "#"; any alpha channel is dropped.
 * Returns null when the input is not a valid color.
 */
export function parseHex(input: string): string | null {
  const value = input.trim().toLowerCase();
  const named = NAMED_COLORS[value];
  if (named) return named;
  const match = /^#?([a-f\d]{3,4}|[a-f\d]{6}|[a-f\d]{8})$/.exec(value);
  if (!match) return null;
  let digits = match[1] ?? '';
  if (digits.length <= 4) digits = digits.split('').map((ch) => ch + ch).join('');
  return '#' + digits.slice(0, 6).toUpperCase();
}

function parseComponents(input: string, prefix: string, count: number): number[] | null {
  const body = input.trim().toLowerCase().replace(new RegExp(`^${prefix}a?\\s*\\(`), '').replace(/\)\s*$/, '');
  const parts = body.split(/[\s,/]+/).filter(Boolean);
  if (parts.length < count) return null;
  const nums = parts.slice(0, count).map((part) => Number(part.replace(/%|deg$/g, '')));
  return nums.every((n) => Number.isFinite(n)) ? nums : null;
}

/** Parses "rgb(255, 0, 128)" or "255 0 128". Returns null if invalid or out of 0–255. */
export function parseRgb(input: string): { r: number; g: number; b: number } | null {
  const nums = parseComponents(input, 'rgb', 3);
  if (!nums || nums.some((n) => n < 0 || n > 255)) return null;
  const [r = 0, g = 0, b = 0] = nums.map(Math.round);
  return { r, g, b };
}

/** Parses "hsl(120, 100%, 25%)". Hue 0–360, saturation and lightness 0–100. */
export function parseHsl(input: string): { h: number; s: number; l: number } | null {
  const nums = parseComponents(input, 'hsl', 3);
  if (!nums) return null;
  const [h = 0, s = 0, l = 0] = nums;
  if (h < 0 || h > 360 || s < 0 || s > 100 || l < 0 || l > 100) return null;
  return { h, s, l };
}

/** Parses "cmyk(0%, 100%, 100%, 0%)". Every channel 0–100. */
export function parseCmyk(input: string): { c: number; m: number; y: number; k: number } | null {
  const nums = parseComponents(input, 'cmyk', 4);
  if (!nums || nums.some((n) => n < 0 || n > 100)) return null;
  const [c = 0, m = 0, y = 0, k = 0] = nums;
  return { c, m, y, k };
}
