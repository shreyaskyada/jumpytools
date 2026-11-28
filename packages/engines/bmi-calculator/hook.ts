'use client';

import { useState, useMemo } from 'react';
import { calculateBmi } from './engine';
import { getImplausibleInputMessage } from './validators';
import { BmiUnitSystem } from './types';

export function useBmiCalculator() {
  const [unitSystem, setUnitSystem] = useState<BmiUnitSystem>('metric');

  // Metric states
  const [heightCm, setHeightCm] = useState('175');
  const [weightKg, setWeightKg] = useState('70');

  // Imperial states
  const [heightFt, setHeightFt] = useState('5');
  const [heightIn, setHeightIn] = useState('9');
  const [weightLbs, setWeightLbs] = useState('154');

  const measurements = useMemo(() => {
    let finalHeightCm = 0;
    let finalWeightKg = 0;

    if (unitSystem === 'metric') {
      finalHeightCm = parseFloat(heightCm);
      finalWeightKg = parseFloat(weightKg);
    } else {
      const ft = parseFloat(heightFt) || 0;
      const inch = parseFloat(heightIn) || 0;
      const lbs = parseFloat(weightLbs) || 0;

      // Imperial to Metric conversion
      finalHeightCm = ft * 30.48 + inch * 2.54;
      finalWeightKg = lbs * 0.45359237;
    }

    if (isNaN(finalHeightCm) || isNaN(finalWeightKg) || finalHeightCm <= 0 || finalWeightKg <= 0) {
      return null;
    }
    return { heightCm: finalHeightCm, weightKg: finalWeightKg };
  }, [unitSystem, heightCm, weightKg, heightFt, heightIn, weightLbs]);

  const inputWarning = useMemo(
    () => (measurements ? getImplausibleInputMessage(measurements.heightCm, measurements.weightKg) : null),
    [measurements]
  );

  const result = useMemo(() => {
    if (!measurements || inputWarning) return null;
    return calculateBmi(measurements.heightCm, measurements.weightKg, unitSystem);
  }, [measurements, inputWarning, unitSystem]);

  return {
    state: {
      unitSystem,
      heightCm,
      weightKg,
      heightFt,
      heightIn,
      weightLbs,
      result,
      inputWarning,
    },
    setUnitSystem,
    setHeightCm,
    setWeightKg,
    setHeightFt,
    setHeightIn,
    setWeightLbs,
  };
}
export default useBmiCalculator;
