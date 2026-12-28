'use client';

import { useCallback, useMemo, useState } from 'react';
import {
  adjustPalette,
  blendPalettes,
  bestLabelColor,
  buildGradient,
  checkPaletteContrast,
  exportPalette,
  getAesthetic,
  makeAccessible,
} from './engine';
import { clampAdjustments } from './validators';
import { AESTHETICS, DEFAULT_ADJUSTMENTS } from './constants';
import type { Aesthetic, ExportFormat, PaletteAdjustments, PaletteRole } from './types';

const FIRST = AESTHETICS[0] as Aesthetic;

export function useAestheticPalette(initialId: string = FIRST.id) {
  const [aestheticId, setAestheticId] = useState(initialId);
  const [blendWithId, setBlendWithId] = useState<string | null>(null);
  const [blendAmount, setBlendAmount] = useState(0.5);
  const [adjustments, setAdjustmentsState] = useState<PaletteAdjustments>(DEFAULT_ADJUSTMENTS);
  const [accessible, setAccessible] = useState(false);
  const [exportFormat, setExportFormat] = useState<ExportFormat>('css');

  const aesthetic = getAesthetic(aestheticId) ?? FIRST;
  const blendWith = blendWithId ? getAesthetic(blendWithId) ?? null : null;

  const name = blendWith ? `${aesthetic.name} x ${blendWith.name}` : aesthetic.name;

  const colors = useMemo(() => {
    const base = blendWith ? blendPalettes(aesthetic, blendWith, blendAmount) : aesthetic.colors;
    const adjusted = adjustPalette(base, adjustments);
    return accessible ? makeAccessible(adjusted) : adjusted;
  }, [aesthetic, blendWith, blendAmount, adjustments, accessible]);

  const roles = useMemo(
    () => Object.fromEntries(colors.map((c) => [c.role, c.hex])) as Record<PaletteRole, string>,
    [colors]
  );
  const checks = useMemo(() => checkPaletteContrast(colors), [colors]);
  const failing = checks.filter((c) => !c.passes).length;
  const gradient = useMemo(() => buildGradient(colors), [colors]);
  const labelColor = useMemo(() => bestLabelColor(colors), [colors]);
  const exportCode = useMemo(() => exportPalette(colors, exportFormat, name), [colors, exportFormat, name]);

  const selectAesthetic = useCallback((id: string) => {
    setAestheticId(id);
    setBlendWithId((current) => (current === id ? null : current));
  }, []);

  const setAdjustment = useCallback((key: keyof PaletteAdjustments, value: number) => {
    setAdjustmentsState((prev) => clampAdjustments({ ...prev, [key]: value }));
  }, []);

  const resetAdjustments = useCallback(() => {
    setAdjustmentsState(DEFAULT_ADJUSTMENTS);
    setAccessible(false);
  }, []);

  /** Picks a random aesthetic (different from the current one). */
  const surprise = useCallback(() => {
    const others = AESTHETICS.filter((a) => a.id !== aestheticId);
    const pick = others[Math.floor(Math.random() * others.length)];
    if (pick) selectAesthetic(pick.id);
  }, [aestheticId, selectAesthetic]);

  return {
    state: {
      aesthetic,
      blendWith,
      blendAmount,
      adjustments,
      accessible,
      exportFormat,
      name,
      colors,
      roles,
      checks,
      failing,
      gradient,
      labelColor,
      exportCode,
    },
    aesthetics: AESTHETICS,
    selectAesthetic,
    setBlendWith: setBlendWithId,
    setBlendAmount,
    setAdjustment,
    resetAdjustments,
    setAccessible,
    setExportFormat,
    surprise,
  };
}
