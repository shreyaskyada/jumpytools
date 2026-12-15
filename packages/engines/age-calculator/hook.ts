'use client';

import { useState, useMemo, useEffect } from 'react';
import { calculateAge } from './engine';

// Format a Date as local YYYY-MM-DD
function toLocalDateInput(d: Date): string {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const date = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${date}`;
}

export function useAgeCalculator() {
  const [birthDateInput, setBirthDateInput] = useState('1995-01-01');
  // Filled in after mount: "today" on the server can differ from the visitor's local
  // date, which would make the server HTML disagree with the first client render.
  const [targetDateInput, setTargetDateInput] = useState('');

  useEffect(() => {
    setTargetDateInput((prev) => prev || toLocalDateInput(new Date()));
  }, []);

  const birthDate = useMemo(() => {
    return new Date(birthDateInput);
  }, [birthDateInput]);

  const targetDate = useMemo(() => {
    return new Date(targetDateInput);
  }, [targetDateInput]);

  const error = useMemo(() => {
    if (isNaN(birthDate.getTime()) || isNaN(targetDate.getTime())) return null;
    if (birthDate.getTime() > targetDate.getTime()) {
      return 'The date of birth is after the "Calculate Age At" date. Pick an earlier birth date or a later target date.';
    }
    return null;
  }, [birthDate, targetDate]);

  const result = useMemo(() => {
    if (error || isNaN(birthDate.getTime()) || isNaN(targetDate.getTime())) {
      return null;
    }
    return calculateAge(birthDate, targetDate);
  }, [birthDate, targetDate, error]);

  return {
    state: {
      birthDateInput,
      targetDateInput,
      result,
      error,
    },
    setBirthDateInput,
    setTargetDateInput,
  };
}
export default useAgeCalculator;
