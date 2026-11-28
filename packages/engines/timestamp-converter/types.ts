export type TimestampUnit = 'seconds' | 'ms' | 'us' | 'ns';
export type TimestampUnitMode = 'auto' | TimestampUnit;

export interface EpochDetails {
  detectedUnit?: 'Seconds' | 'Milliseconds' | 'Microseconds' | 'Nanoseconds';
  localStr?: string;
  utcStr?: string;
  isoStr?: string;
  utcStringStr?: string;
  relativeStr?: string;
  error?: string;
}

export interface DateToEpochDetails {
  sec?: string;
  ms?: string;
  relative?: string;
  error?: string;
}

export interface TimestampConverterState {
  // Live Unix Clock
  currentUnix: number;
  currentMs: number;
  isClockRunning: boolean;
  copiedClockSec: boolean;
  copiedClockMs: boolean;

  // Epoch to Date
  epochInput: string;
  unitMode: TimestampUnitMode;
  copiedField: string | null;

  // Date to Epoch
  dateInput: string;
  dateTz: 'local' | 'utc';
  dateMsOffset: number;
  copiedEpochSec: boolean;
  copiedEpochMs: boolean;
}
