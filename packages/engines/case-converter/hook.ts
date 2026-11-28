'use client';

import { useState, useCallback, useMemo } from 'react';
import { SAMPLE_TEXT } from './constants';

export function useCaseConverter() {
  const [text, setTextState] = useState<string>('');

  const setText = useCallback((val: string) => {
    setTextState(val);
  }, []);

  const handleClear = useCallback(() => {
    setTextState('');
  }, []);

  const handleLoadSample = useCallback(() => {
    setTextState(SAMPLE_TEXT);
  }, []);

  // Each action applies to the text as it currently appears, so cleanups can be chained
  // (e.g. remove blank lines, then remove duplicates) and case changes build on each other.
  const applyTransform = useCallback((fn: (str: string) => string) => {
    setTextState((prev) => fn(prev));
  }, []);

  const displayText = text;

  // Stats computed on the active display text
  const stats = useMemo(() => {
    const textVal = displayText;
    const charCountWithSpaces = textVal.length;
    const charCountWithoutSpaces = textVal.replace(/\s/g, '').length;
    const wordsArray = textVal.trim().split(/\s+/).filter((w) => w.length > 0);
    const wordCount = wordsArray.length;
    const lineCount = textVal === '' ? 0 : textVal.split('\n').length;

    return {
      charCountWithSpaces,
      charCountWithoutSpaces,
      wordCount,
      lineCount,
    };
  }, [displayText]);

  return {
    state: {
      text: displayText,
    },
    stats,
    setText,
    handleClear,
    handleLoadSample,
    applyTransform,
  };
}
export type UseCaseConverterReturn = ReturnType<typeof useCaseConverter>;
