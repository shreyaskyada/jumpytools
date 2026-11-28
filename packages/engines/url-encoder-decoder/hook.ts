'use client';

import { useState, useEffect, useCallback } from 'react';
import { UrlEncoderDecoderState } from './types';
import { encodeUrlComponent, decodeUrlComponent } from './engine';

export function useUrlEncoderDecoder() {
  const [state, setState] = useState<UrlEncoderDecoderState>({
    input: '',
    output: '',
    error: null,
    mode: 'encode',
    copied: false,
  });

  useEffect(() => {
    if (!state.input) {
      setState((prev) => ({ ...prev, output: '', error: null }));
      return;
    }

    const result = state.mode === 'encode' ? encodeUrlComponent(state.input) : decodeUrlComponent(state.input);
    setState((prev) => ({ ...prev, output: result.value, error: result.error }));
  }, [state.input, state.mode]);

  useEffect(() => {
    if (state.copied) {
      const timer = setTimeout(() => {
        setState((prev) => ({ ...prev, copied: false }));
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [state.copied]);

  const setInput = useCallback((val: string) => {
    setState((prev) => ({ ...prev, input: val }));
  }, []);

  const setMode = useCallback((val: 'encode' | 'decode') => {
    setState((prev) => ({ ...prev, mode: val }));
  }, []);

  const toggleMode = useCallback(() => {
    setState((prev) => {
      const nextMode = prev.mode === 'encode' ? 'decode' : 'encode';
      const hasValidOutput = prev.output && !prev.error;
      return {
        ...prev,
        mode: nextMode,
        input: hasValidOutput ? prev.output : prev.input,
      };
    });
  }, []);

  const triggerCopy = useCallback(() => {
    setState((prev) => ({ ...prev, copied: true }));
  }, []);

  return {
    state,
    setInput,
    setMode,
    toggleMode,
    triggerCopy,
  };
}
