'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { RegexTesterState } from './types';
import { testRegex } from './engine';

export function useRegexTester() {
  const [state, setState] = useState<RegexTesterState>({
    pattern: '',
    flags: 'g',
    testString: '',
    result: null,
  });

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      if (!state.pattern && !state.testString) {
        setState((prev) => ({ ...prev, result: null }));
        return;
      }

      const result = testRegex(state.pattern, state.flags, state.testString);
      setState((prev) => ({ ...prev, result }));
    }, 150);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [state.pattern, state.flags, state.testString]);

  const setPattern = useCallback((val: string) => {
    setState((prev) => ({ ...prev, pattern: val }));
  }, []);

  const setFlags = useCallback((val: string) => {
    setState((prev) => ({ ...prev, flags: val }));
  }, []);

  const setTestString = useCallback((val: string) => {
    setState((prev) => ({ ...prev, testString: val }));
  }, []);

  const toggleFlag = useCallback((flag: string) => {
    setState((prev) => {
      const hasFlag = prev.flags.includes(flag);
      const newFlags = hasFlag
        ? prev.flags.replace(flag, '')
        : prev.flags + flag;
      return { ...prev, flags: newFlags };
    });
  }, []);

  const loadPreset = useCallback((pattern: string, flags: string) => {
    setState((prev) => ({ ...prev, pattern, flags }));
  }, []);

  const clear = useCallback(() => {
    setState({
      pattern: '',
      flags: 'g',
      testString: '',
      result: null,
    });
  }, []);

  return {
    state,
    setPattern,
    setFlags,
    setTestString,
    toggleFlag,
    loadPreset,
    clear,
  };
}
