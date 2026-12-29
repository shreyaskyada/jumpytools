'use client';

import { useCallback, useMemo, useState } from 'react';
import { buildQuizDeck, checkBehavior, getQuizRank, summarizeScan } from './engine';
import { validateBehaviorInput } from './validators';
import { MAX_SCAN_ITEMS, QUIZ_SIZE } from './constants';
import type { CheckResult, FlagContext, FlagEntry, Verdict } from './types';

export type FlagMode = 'check' | 'quiz';

export function useRedFlagChecker() {
  const [mode, setMode] = useState<FlagMode>('check');
  const [input, setInput] = useState('');
  const [context, setContext] = useState<FlagContext | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CheckResult | null>(null);
  const [scan, setScan] = useState<FlagEntry[]>([]);

  // Quiz state
  const [seed, setSeed] = useState(1);
  const [quizIndex, setQuizIndex] = useState(0);
  const [guess, setGuess] = useState<Verdict | null>(null);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const deck = useMemo(() => buildQuizDeck(seed, QUIZ_SIZE, context), [seed, context]);
  const summary = useMemo(() => summarizeScan(scan), [scan]);
  const quizDone = quizIndex >= deck.length;
  const quizRank = useMemo(() => getQuizRank(correct, deck.length), [correct, deck.length]);

  const check = useCallback(
    (text?: string) => {
      const value = text ?? input;
      if (text !== undefined) setInput(text);
      const validation = validateBehaviorInput(value);
      setError(validation);
      if (validation) {
        setResult(null);
        return;
      }
      setResult(checkBehavior(value, context));
    },
    [input, context]
  );

  /** Shows a specific library entry as the result (used by "did you mean" chips). */
  const pickEntry = useCallback((entry: FlagEntry) => {
    setResult({ input: entry.behavior, match: entry, confidence: 'high', negatedGreen: false, alternatives: [] });
  }, []);

  const addToScan = useCallback((entry: FlagEntry) => {
    setScan((prev) =>
      prev.some((e) => e.id === entry.id) || prev.length >= MAX_SCAN_ITEMS ? prev : [...prev, entry]
    );
  }, []);

  const removeFromScan = useCallback((id: string) => {
    setScan((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearScan = useCallback(() => setScan([]), []);

  const answer = useCallback(
    (verdict: Verdict) => {
      const card = deck[quizIndex];
      if (!card || guess) return;
      setGuess(verdict);
      if (card.verdict === verdict) {
        setCorrect((c) => c + 1);
        setStreak((s) => {
          const next = s + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    },
    [deck, quizIndex, guess]
  );

  const nextCard = useCallback(() => {
    setGuess(null);
    setQuizIndex((i) => i + 1);
  }, []);

  const restartQuiz = useCallback(() => {
    setSeed((s) => (s * 16807) % 2147483647 || 1);
    setQuizIndex(0);
    setGuess(null);
    setCorrect(0);
    setStreak(0);
  }, []);

  const changeContext = useCallback((next: FlagContext | undefined) => {
    setContext(next);
    setQuizIndex(0);
    setGuess(null);
    setCorrect(0);
    setStreak(0);
  }, []);

  return {
    state: {
      mode,
      input,
      context,
      error,
      result,
      scan,
      summary,
      quiz: {
        deck,
        index: quizIndex,
        card: deck[quizIndex] ?? null,
        guess,
        correct,
        streak,
        bestStreak,
        done: quizDone,
        rank: quizRank,
      },
    },
    setMode,
    setInput,
    setContext: changeContext,
    check,
    pickEntry,
    addToScan,
    removeFromScan,
    clearScan,
    answer,
    nextCard,
    restartQuiz,
  };
}
