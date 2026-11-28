export interface RegexMatch {
  fullMatch: string;
  index: number;
  endIndex: number;
  groups: { name: string | null; value: string }[];
}

export interface RegexResult {
  matches: RegexMatch[];
  isValid: boolean;
  error: string | null;
  matchCount: number;
  executionTimeMs: number;
}

export interface RegexTesterState {
  pattern: string;
  flags: string;
  testString: string;
  result: RegexResult | null;
}
