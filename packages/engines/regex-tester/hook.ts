'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { requestAiTask, AiRequestError } from '@repo/services/ai';
import { RegexAiExplainState, RegexAiGenerateState, RegexTesterState } from './types';
import {
  checkRegexExamples,
  parseRegexExplanation,
  parseRegexSuggestion,
  testRegex,
} from './engine';
import { validateRegexExplainInput, validateRegexGenerateInput } from './validators';
import { REGEX_AI_TASKS } from './constants';

const INITIAL_STATE: RegexTesterState = {
  pattern: '',
  flags: 'g',
  testString: '',
  result: null,
};

const IDLE_GENERATE: RegexAiGenerateState = { status: 'idle', error: null, suggestion: null };

const IDLE_EXPLAIN: RegexAiExplainState = {
  status: 'idle',
  error: null,
  explanation: null,
  examples: [],
  pattern: '',
  flags: '',
};

function aiErrorMessage(error: unknown): string {
  if (error instanceof AiRequestError || error instanceof Error) return error.message;
  return 'Something went wrong while contacting the AI. Please try again.';
}

export function useRegexTester() {
  const [state, setState] = useState<RegexTesterState>(INITIAL_STATE);
  const [aiDescription, setAiDescription] = useState('');
  const [aiGenerate, setAiGenerate] = useState<RegexAiGenerateState>(IDLE_GENERATE);
  const [aiExplain, setAiExplain] = useState<RegexAiExplainState>(IDLE_EXPLAIN);

  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const generateAbortRef = useRef<AbortController | null>(null);
  const explainAbortRef = useRef<AbortController | null>(null);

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

  // Cancel in-flight AI requests when the tool unmounts.
  useEffect(() => {
    return () => {
      generateAbortRef.current?.abort();
      explainAbortRef.current?.abort();
    };
  }, []);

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

  /** Asks the AI for a pattern matching `aiDescription` and loads it into the tester. */
  const generateWithAi = useCallback(async () => {
    const input = { description: aiDescription.trim() };
    const inputError = validateRegexGenerateInput(input);
    if (inputError) {
      setAiGenerate({ status: 'error', error: inputError, suggestion: null });
      return;
    }

    generateAbortRef.current?.abort();
    const controller = new AbortController();
    generateAbortRef.current = controller;
    setAiGenerate({ status: 'loading', error: null, suggestion: null });

    try {
      const raw = await requestAiTask<unknown>(REGEX_AI_TASKS.generate, input, {
        signal: controller.signal,
      });
      const suggestion = parseRegexSuggestion(raw);
      if (!suggestion.pattern) {
        setAiGenerate({
          status: 'error',
          error: suggestion.explanation || 'Describe the text you want to match, for example "email addresses".',
          suggestion: null,
        });
        return;
      }
      setState((prev) => ({
        ...prev,
        pattern: suggestion.pattern,
        flags: suggestion.flags,
        // Never overwrite text the user typed; only fill an empty test area.
        testString: prev.testString.trim() ? prev.testString : suggestion.sampleText,
      }));
      setAiGenerate({ status: 'success', error: null, suggestion });
    } catch (error) {
      if (controller.signal.aborted) return;
      setAiGenerate({ status: 'error', error: aiErrorMessage(error), suggestion: null });
    }
  }, [aiDescription]);

  /** Asks the AI to explain the current pattern, then verifies its examples locally. */
  const explainWithAi = useCallback(async () => {
    const pattern = state.pattern;
    const flags = state.flags;
    const inputError = validateRegexExplainInput({ pattern, flags });
    if (inputError) {
      setAiExplain({ ...IDLE_EXPLAIN, status: 'error', error: inputError, pattern, flags });
      return;
    }

    explainAbortRef.current?.abort();
    const controller = new AbortController();
    explainAbortRef.current = controller;
    setAiExplain({ ...IDLE_EXPLAIN, status: 'loading', pattern, flags });

    try {
      const raw = await requestAiTask<unknown>(
        REGEX_AI_TASKS.explain,
        { pattern, flags },
        { signal: controller.signal }
      );
      const explanation = parseRegexExplanation(raw);
      setAiExplain({
        status: 'success',
        error: null,
        explanation,
        examples: checkRegexExamples(pattern, flags, explanation),
        pattern,
        flags,
      });
    } catch (error) {
      if (controller.signal.aborted) return;
      setAiExplain({ ...IDLE_EXPLAIN, status: 'error', error: aiErrorMessage(error), pattern, flags });
    }
  }, [state.pattern, state.flags]);

  const clear = useCallback(() => {
    generateAbortRef.current?.abort();
    explainAbortRef.current?.abort();
    setState(INITIAL_STATE);
    setAiDescription('');
    setAiGenerate(IDLE_GENERATE);
    setAiExplain(IDLE_EXPLAIN);
  }, []);

  // AI results describe a specific pattern; hide them once the user edits it.
  const aiSuggestionIsCurrent =
    aiGenerate.suggestion !== null &&
    aiGenerate.suggestion.pattern === state.pattern &&
    aiGenerate.suggestion.flags === state.flags;
  const aiExplanationIsCurrent =
    aiExplain.status !== 'idle' && aiExplain.pattern === state.pattern && aiExplain.flags === state.flags;

  return {
    state,
    setPattern,
    setFlags,
    setTestString,
    toggleFlag,
    loadPreset,
    clear,
    aiDescription,
    setAiDescription,
    aiGenerate,
    aiExplain,
    aiSuggestionIsCurrent,
    aiExplanationIsCurrent,
    generateWithAi,
    explainWithAi,
  };
}
