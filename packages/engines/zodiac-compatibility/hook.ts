'use client';

import { useCallback, useMemo, useState } from 'react';
import { calculateCompatibility, formatShareText, getSignFromDate, rankMatches } from './engine';
import { isValidMonthDay } from './validators';
import type { SignId } from './types';

export type SignSlot = 'a' | 'b';

export function useZodiacCompatibility(initialA: SignId = 'leo', initialB: SignId = 'sagittarius') {
  const [signA, setSignA] = useState<SignId>(initialA);
  const [signB, setSignB] = useState<SignId>(initialB);
  const [rankFor, setRankFor] = useState<SignSlot>('a');
  const [birthdayError, setBirthdayError] = useState<Partial<Record<SignSlot, string>>>({});

  const result = useMemo(() => calculateCompatibility(signA, signB), [signA, signB]);
  const ranking = useMemo(() => rankMatches(rankFor === 'a' ? signA : signB), [rankFor, signA, signB]);
  const shareText = useMemo(() => formatShareText(result), [result]);

  const setSign = useCallback((slot: SignSlot, id: SignId) => {
    if (slot === 'a') setSignA(id);
    else setSignB(id);
  }, []);

  /** Picks the sign for a birthday. Returns false (and sets an error) for impossible dates. */
  const setFromBirthday = useCallback((slot: SignSlot, month: number, day: number) => {
    if (!isValidMonthDay(month, day)) {
      setBirthdayError((prev) => ({ ...prev, [slot]: 'Enter a real date, e.g. month 7 and day 23.' }));
      return false;
    }
    setBirthdayError((prev) => ({ ...prev, [slot]: undefined }));
    const sign = getSignFromDate(month, day);
    if (slot === 'a') setSignA(sign.id);
    else setSignB(sign.id);
    return true;
  }, []);

  const swap = useCallback(() => {
    setSignA(signB);
    setSignB(signA);
  }, [signA, signB]);

  return {
    state: { signA, signB, result, ranking, rankFor, shareText, birthdayError },
    setSign,
    setFromBirthday,
    setRankFor,
    swap,
  };
}
