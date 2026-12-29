import { ADJUSTMENT_LIMITS } from './constants';
import type { PaletteAdjustments } from './types';

export function isValidHexColor(hex: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(hex.trim());
}

export function clampAdjustments(adj: PaletteAdjustments): PaletteAdjustments {
  const clamp = (n: number, limit: number) =>
    Number.isFinite(n) ? Math.max(-limit, Math.min(limit, n)) : 0;
  return {
    warmth: clamp(adj.warmth, ADJUSTMENT_LIMITS.warmth),
    lightness: clamp(adj.lightness, ADJUSTMENT_LIMITS.lightness),
    saturation: clamp(adj.saturation, ADJUSTMENT_LIMITS.saturation),
  };
}
