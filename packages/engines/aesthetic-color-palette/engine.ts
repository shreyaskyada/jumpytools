import { hexToRgb, rgbToHex, rgbToHsl, hslToRgb } from '../color-converter/engine';
import { AESTHETICS, BLEND_NEUTRAL_TINT, PALETTE_ROLES } from './constants';
import type {
  Aesthetic,
  ContrastCheck,
  ContrastRating,
  ExportFormat,
  PaletteAdjustments,
  PaletteColor,
  PaletteRole,
} from './types';

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function getAesthetic(id: string): Aesthetic | undefined {
  return AESTHETICS.find((a) => a.id === id);
}

export function getRole(colors: PaletteColor[], role: PaletteRole): string {
  return colors.find((c) => c.role === role)?.hex ?? '#000000';
}

// ───────────── Colour adjustment ─────────────

/** Signed shortest distance in degrees from hue `from` to hue `to` (-180..180). */
function hueDelta(from: number, to: number): number {
  return ((to - from + 540) % 360) - 180;
}

export function adjustColor(hex: string, adj: PaletteAdjustments): string {
  const { r, g, b } = hexToRgb(hex);
  const hsl = rgbToHsl(r, g, b);
  let h = hsl.h;
  if (adj.warmth !== 0 && hsl.s > 4) {
    // Pull the hue part of the way toward orange (30°) or toward blue (210°).
    const target = adj.warmth > 0 ? 30 : 210;
    h = (h + hueDelta(h, target) * (Math.abs(adj.warmth) / 100) * 0.6 + 360) % 360;
  }
  const s = clamp(hsl.s + adj.saturation, 0, 100);
  const l = clamp(hsl.l + adj.lightness, 0, 100);
  const out = hslToRgb(h, s, l);
  return rgbToHex(out.r, out.g, out.b);
}

export function adjustPalette(colors: PaletteColor[], adj: PaletteAdjustments): PaletteColor[] {
  if (adj.warmth === 0 && adj.lightness === 0 && adj.saturation === 0) return colors;
  return colors.map((c) => ({ ...c, hex: adjustColor(c.hex, adj) }));
}

/** Mixes two hex colours in sRGB. `t` = 0 gives `a`, 1 gives `b`. */
export function mixHex(a: string, b: string, t = 0.5): string {
  const x = hexToRgb(a);
  const y = hexToRgb(b);
  const lerp = (p: number, q: number) => Math.round(p + (q - p) * t);
  return rgbToHex(lerp(x.r, y.r), lerp(x.g, y.g), lerp(x.b, y.b));
}

/**
 * Blends two aesthetics, e.g. Dark Academia × Y2K. The first aesthetic keeps its light or dark
 * structure (background, surface, text are only tinted toward the second), while the accent
 * and highlight colours are mixed by `t`. Mixing every role 50/50 would turn a dark palette
 * plus a light one into mid-grey mud.
 */
export function blendPalettes(a: Aesthetic, b: Aesthetic, t = 0.5): PaletteColor[] {
  return PALETTE_ROLES.map((role) => {
    const ca = a.colors.find((c) => c.role === role);
    const cb = b.colors.find((c) => c.role === role);
    const neutral = role === 'background' || role === 'surface' || role === 'text';
    return {
      role,
      name: neutral ? `${ca?.name ?? ''} (tinted)` : `${ca?.name ?? ''} × ${cb?.name ?? ''}`,
      hex: mixHex(ca?.hex ?? '#000000', cb?.hex ?? '#000000', neutral ? BLEND_NEUTRAL_TINT : t),
    };
  });
}

// ───────────── WCAG contrast ─────────────

/** WCAG 2.x relative luminance of an sRGB colour. */
export function relativeLuminance(hex: string): number {
  const { r, g, b } = hexToRgb(hex);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrastRatio(a: string, b: string): number {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  const ratio = (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  return Math.round(ratio * 100) / 100;
}

export function rateContrast(ratio: number): ContrastRating {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}

/** Picks whichever of the palette's text or background colour reads better on the accent. */
export function bestLabelColor(colors: PaletteColor[]): string {
  const accent = getRole(colors, 'accent');
  const text = getRole(colors, 'text');
  const bg = getRole(colors, 'background');
  return contrastRatio(text, accent) >= contrastRatio(bg, accent) ? text : bg;
}

function makeCheck(id: string, label: string, fg: string, bg: string, required: number): ContrastCheck {
  const ratio = contrastRatio(fg, bg);
  return { id, label, foreground: fg, background: bg, ratio, rating: rateContrast(ratio), required, passes: ratio >= required };
}

export function checkPaletteContrast(colors: PaletteColor[]): ContrastCheck[] {
  const bg = getRole(colors, 'background');
  const surface = getRole(colors, 'surface');
  const text = getRole(colors, 'text');
  const accent = getRole(colors, 'accent');
  return [
    makeCheck('text-bg', 'Body text on background', text, bg, 4.5),
    makeCheck('text-surface', 'Body text on cards', text, surface, 4.5),
    makeCheck('accent-bg', 'Accent (buttons, icons) on background', accent, bg, 3),
    makeCheck('label-accent', 'Button label on accent', bestLabelColor(colors), accent, 4.5),
  ];
}

/**
 * Moves `fg` lightness away from `bg` one step at a time until the pair reaches `target`.
 * Keeps hue and saturation, so the colour still belongs to the aesthetic.
 */
export function ensureContrast(fg: string, bg: string, target: number): string {
  if (contrastRatio(fg, bg) >= target) return fg;
  const { r, g, b } = hexToRgb(fg);
  const hsl = rgbToHsl(r, g, b);
  const darken = relativeLuminance(bg) > 0.18;
  for (let l = hsl.l; l >= 0 && l <= 100; l += darken ? -1 : 1) {
    const c = hslToRgb(hsl.h, hsl.s, l);
    const hex = rgbToHex(c.r, c.g, c.b);
    if (contrastRatio(hex, bg) >= target) return hex;
  }
  return darken ? '#000000' : '#FFFFFF';
}

/** Fixes failing text and accent pairings with the smallest lightness change possible. */
export function makeAccessible(colors: PaletteColor[]): PaletteColor[] {
  const bg = getRole(colors, 'background');
  const surface = getRole(colors, 'surface');
  // Text must pass on whichever of background/surface is closer to it in luminance.
  const textOnBg = ensureContrast(getRole(colors, 'text'), bg, 4.5);
  const text = ensureContrast(textOnBg, surface, 4.5);
  let accent = ensureContrast(getRole(colors, 'accent'), bg, 3);
  // Then make sure a button label (text or background colour) is readable on the accent,
  // as long as that does not break the accent's own contrast against the background.
  const withAccent = (hex: string) =>
    colors.map((c) => (c.role === 'text' ? { ...c, hex: text } : c.role === 'accent' ? { ...c, hex } : c));
  const label = bestLabelColor(withAccent(accent));
  const relabelled = ensureContrast(accent, label, 4.5);
  if (contrastRatio(relabelled, bg) >= 3) accent = relabelled;
  return colors.map((c) =>
    c.role === 'text' ? { ...c, hex: text } : c.role === 'accent' ? { ...c, hex: accent } : c
  );
}

// ───────────── Export ─────────────

/** Gradient through the palette's expressive colours: accent → highlight → surface. */
export function buildGradient(colors: PaletteColor[], angle = 135): string {
  const hexes = [getRole(colors, 'accent'), getRole(colors, 'highlight'), getRole(colors, 'surface')];
  const stops = hexes.map((hex, i) => `${hex} ${Math.round((i / (hexes.length - 1)) * 100)}%`);
  return `linear-gradient(${angle}deg, ${stops.join(', ')})`;
}

export function slugifyName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'palette';
}

export function exportPalette(colors: PaletteColor[], format: ExportFormat, name: string): string {
  const slug = slugifyName(name);
  switch (format) {
    case 'css':
      return [
        `/* ${name} palette */`,
        ':root {',
        ...colors.map((c) => `  --${slug}-${c.role}: ${c.hex};`),
        `  --${slug}-gradient: ${buildGradient(colors)};`,
        '}',
      ].join('\n');
    case 'tailwind':
      return [
        `/* Tailwind CSS v4 — add to your main CSS file. Use as bg-${slug}-background, text-${slug}-accent, … */`,
        '@theme {',
        ...colors.map((c) => `  --color-${slug}-${c.role}: ${c.hex};`),
        '}',
      ].join('\n');
    case 'scss':
      return colors.map((c) => `$${slug}-${c.role}: ${c.hex};`).join('\n');
    case 'json':
      return JSON.stringify(
        { name, colors: Object.fromEntries(colors.map((c) => [c.role, c.hex])) },
        null,
        2
      );
    case 'gradient':
      return `background: ${buildGradient(colors)};`;
  }
}
