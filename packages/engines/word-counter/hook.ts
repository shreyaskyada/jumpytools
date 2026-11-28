'use client';

import { useState, useCallback, useMemo } from 'react';
import { WordCounterState } from './types';
import { SAMPLE_TEXT } from './constants';
import { getWordDensity, analyzeText } from './engine';

export function useWordCounter() {
  const [state, setState] = useState<WordCounterState>({
    text: '',
    excludeStopWords: true,
  });

  const setText = useCallback((val: string) => {
    setState((prev) => ({ ...prev, text: val }));
  }, []);

  const setExcludeStopWords = useCallback((val: boolean) => {
    setState((prev) => ({ ...prev, excludeStopWords: val }));
  }, []);

  const handleClear = useCallback(() => {
    setState((prev) => ({ ...prev, text: '' }));
  }, []);

  const handleLoadSample = useCallback(() => {
    setState((prev) => ({ ...prev, text: SAMPLE_TEXT }));
  }, []);

  // Stats Calculations
  const stats = useMemo(() => analyzeText(state.text), [state.text]);

  const densityResult = useMemo(() => {
    return getWordDensity(state.text, state.excludeStopWords);
  }, [state.text, state.excludeStopWords]);

  return {
    state,
    stats,
    densityResult,
    setText,
    setExcludeStopWords,
    handleClear,
    handleLoadSample,
  };
}
export type UseWordCounterReturn = ReturnType<typeof useWordCounter>;
