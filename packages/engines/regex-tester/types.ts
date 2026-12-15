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

// ---------------------------------------------------------------------------
// AI assist (generate a pattern from a description, explain a pattern)
// ---------------------------------------------------------------------------

export interface RegexGenerateInput {
  description: string;
}

export interface RegexExplainInput {
  pattern: string;
  flags: string;
}

export interface RegexAiSuggestion {
  /** Empty when the description could not be turned into a pattern. */
  pattern: string;
  flags: string;
  explanation: string;
  sampleText: string;
}

export interface RegexAiExplanationPart {
  token: string;
  meaning: string;
}

export interface RegexAiExplanation {
  summary: string;
  parts: RegexAiExplanationPart[];
  matchExamples: string[];
  nonMatchExamples: string[];
  warnings: string[];
}

/** An AI-supplied example, re-checked against the real RegExp engine. */
export interface RegexExampleCheck {
  text: string;
  expectedMatch: boolean;
  actualMatch: boolean;
}

export type RegexAiStatus = 'idle' | 'loading' | 'success' | 'error';

export interface RegexAiGenerateState {
  status: RegexAiStatus;
  error: string | null;
  suggestion: RegexAiSuggestion | null;
}

export interface RegexAiExplainState {
  status: RegexAiStatus;
  error: string | null;
  explanation: RegexAiExplanation | null;
  examples: RegexExampleCheck[];
  /** The pattern and flags this explanation was produced for. */
  pattern: string;
  flags: string;
}
