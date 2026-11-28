'use client';

import { useState, useCallback } from 'react';
import {
  hexToRgb,
  rgbToHex,
  rgbToHsl,
  hslToRgb,
  rgbToCmyk,
  cmykToRgb,
  formatRgb,
  formatHsl,
  formatCmyk,
  parseHex,
  parseRgb,
  parseHsl,
  parseCmyk,
} from './engine';
import { ColorFormat } from './types';

// Turns user text in any field into a canonical "#RRGGBB", or null if it does not parse.
const PARSERS: Record<ColorFormat, (value: string) => string | null> = {
  HEX: parseHex,
  RGB: (value) => {
    const rgb = parseRgb(value);
    return rgb ? rgbToHex(rgb.r, rgb.g, rgb.b) : null;
  },
  HSL: (value) => {
    const hsl = parseHsl(value);
    if (!hsl) return null;
    const rgb = hslToRgb(hsl.h, hsl.s, hsl.l);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  },
  CMYK: (value) => {
    const cmyk = parseCmyk(value);
    if (!cmyk) return null;
    const rgb = cmykToRgb(cmyk.c, cmyk.m, cmyk.y, cmyk.k);
    return rgbToHex(rgb.r, rgb.g, rgb.b);
  },
};

const FORMAT_HINTS: Record<ColorFormat, string> = {
  HEX: 'Use #RGB or #RRGGBB, e.g. #3B82F6',
  RGB: 'Use rgb(0-255, 0-255, 0-255)',
  HSL: 'Use hsl(0-360, 0-100%, 0-100%)',
  CMYK: 'Use cmyk(0-100%, 0-100%, 0-100%, 0-100%)',
};

export function useColorConverter() {
  const [hex, setHexState] = useState('#3B82F6');
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);
  // Text the user is currently typing in a field. It is kept verbatim while editing so
  // partial input is never overwritten, and dropped on blur to show the canonical value.
  const [drafts, setDrafts] = useState<Partial<Record<ColorFormat, string>>>({});

  // Derived state
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const cmyk = rgbToCmyk(rgb.r, rgb.g, rgb.b);

  const rgbString = formatRgb(rgb);
  const hslString = formatHsl(hsl);
  const cmykString = formatCmyk(cmyk);

  const canonical: Record<ColorFormat, string> = {
    HEX: hex.toUpperCase(),
    RGB: rgbString,
    HSL: hslString,
    CMYK: cmykString,
  };

  const fieldValues = Object.fromEntries(
    (Object.keys(canonical) as ColorFormat[]).map((f) => [f, drafts[f] ?? canonical[f]])
  ) as Record<ColorFormat, string>;

  const fieldErrors = Object.fromEntries(
    (Object.keys(canonical) as ColorFormat[]).map((f) => {
      const draft = drafts[f];
      return [f, draft !== undefined && draft.trim() !== '' && !PARSERS[f](draft) ? FORMAT_HINTS[f] : null];
    })
  ) as Record<ColorFormat, string | null>;

  // Used by the visual picker, which always supplies a valid hex.
  const setHex = useCallback((value: string) => {
    const parsed = parseHex(value);
    if (parsed) {
      setHexState(parsed);
      setDrafts({});
    }
  }, []);

  const handleFieldChange = useCallback((format: ColorFormat, value: string) => {
    setDrafts({ [format]: value });
    const parsed = PARSERS[format](value);
    if (parsed) setHexState(parsed);
  }, []);

  const handleFieldBlur = useCallback((format: ColorFormat) => {
    setDrafts((prev) => {
      const next = { ...prev };
      delete next[format];
      return next;
    });
  }, []);

  const handleHexChange = useCallback((value: string) => handleFieldChange('HEX', value), [handleFieldChange]);
  const handleRgbChange = useCallback((value: string) => handleFieldChange('RGB', value), [handleFieldChange]);
  const handleHslChange = useCallback((value: string) => handleFieldChange('HSL', value), [handleFieldChange]);
  const handleCmykChange = useCallback((value: string) => handleFieldChange('CMYK', value), [handleFieldChange]);

  const triggerCopy = useCallback((format: string) => {
    setCopiedFormat(format);
    setTimeout(() => setCopiedFormat(null), 2000);
  }, []);

  return {
    state: {
      hex,
      copiedFormat,
      rgb,
      hsl,
      cmyk,
      rgbString,
      hslString,
      cmykString,
      fieldValues,
      fieldErrors,
    },
    setHex,
    handleFieldChange,
    handleFieldBlur,
    handleHexChange,
    handleRgbChange,
    handleHslChange,
    handleCmykChange,
    triggerCopy,
  };
}
