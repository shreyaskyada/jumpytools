export type Verdict = 'red' | 'green' | 'depends';

export type FlagCategory =
  | 'respect'
  | 'communication'
  | 'trust'
  | 'control'
  | 'effort'
  | 'conflict'
  | 'boundaries';

export type FlagContext = 'dating' | 'friendship' | 'work';

export interface FlagEntry {
  id: string;
  /** Short description of the behavior, written as a statement. */
  behavior: string;
  verdict: Verdict;
  category: FlagCategory;
  contexts: FlagContext[];
  /** Phrases people commonly type for this behavior (matched after normalisation). */
  keywords: string[];
  why: string;
  whatToDo: string;
  /** True when the behavior can indicate abuse; the UI shows support resources. */
  safety?: boolean;
}

export type MatchConfidence = 'high' | 'medium' | 'low';

export interface CheckResult {
  input: string;
  match: FlagEntry | null;
  confidence: MatchConfidence | null;
  /** The input used a negation ("never", "doesn't") but matched a green flag only loosely. */
  negatedGreen: boolean;
  alternatives: FlagEntry[];
}

export type ScanLevel = 'empty' | 'healthy' | 'mixed' | 'concerning' | 'serious';

export interface ScanSummary {
  red: number;
  green: number;
  depends: number;
  level: ScanLevel;
  title: string;
  message: string;
  hasSafetyConcern: boolean;
}

export interface QuizRank {
  title: string;
  message: string;
}
