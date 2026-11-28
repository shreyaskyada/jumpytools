'use client';

import { useState, useCallback, useMemo } from 'react';
import { drawRandomNumbers, formatNumbers } from './engine';
import { checkRandomInput } from './validators';
import { SortOrder, NumberDelimiter } from './types';

export function useNumberRandomizer() {
  // Fields are kept as text so they can be cleared and retyped freely.
  const [min, setMin] = useState<string>('1');
  const [max, setMax] = useState<string>('100');
  const [count, setCount] = useState<string>('10');
  const [allowDuplicates, setAllowDuplicates] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOrder>('none');
  const [delimiter, setDelimiter] = useState<NumberDelimiter>('comma');
  const [numbers, setNumbers] = useState<number[] | null>(null);

  const check = useMemo(
    () => checkRandomInput(min, max, count, allowDuplicates),
    [min, max, count, allowDuplicates]
  );

  // Numbers are only drawn when the user clicks Generate, never while typing.
  const handleGenerate = useCallback(() => {
    if (check.error) return;
    setNumbers(drawRandomNumbers(Number(min), Number(max), Number(count), allowDuplicates));
  }, [check.error, min, max, count, allowDuplicates]);

  const handleClear = useCallback(() => {
    setMin('1');
    setMax('100');
    setCount('10');
    setAllowDuplicates(false);
    setSortBy('none');
    setDelimiter('comma');
    setNumbers(null);
  }, []);

  // Sorting and separators re-format the current draw without drawing again.
  const output = useMemo(
    () => (numbers ? formatNumbers(numbers, sortBy, delimiter) : ''),
    [numbers, sortBy, delimiter]
  );

  return {
    state: {
      min,
      max,
      count,
      allowDuplicates,
      sortBy,
      delimiter,
      output,
      error: check.error,
      warning: check.warning,
      hasGenerated: numbers !== null,
    },
    setMin,
    setMax,
    setCount,
    setAllowDuplicates,
    setSortBy,
    setDelimiter,
    handleGenerate,
    handleClear,
  };
}
export type UseNumberRandomizerReturn = ReturnType<typeof useNumberRandomizer>;
