import { FLAG_LIBRARY, NEGATION_WORDS, STOP_WORDS } from './constants';
import type {
  CheckResult,
  FlagContext,
  FlagEntry,
  MatchConfidence,
  QuizRank,
  ScanSummary,
  Verdict,
} from './types';

/** Lowercase, drop apostrophes ("doesn't" → "doesnt") and collapse punctuation to spaces. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[’'`]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Very small suffix stemmer: "respects", "respected", "respecting" → "respect". */
export function stemWord(word: string): string {
  let w = word;
  if (w.length > 4 && w.endsWith('ies')) w = `${w.slice(0, -3)}y`;
  else if (w.length > 5 && w.endsWith('ing')) w = w.slice(0, -3);
  else if (w.length > 4 && w.endsWith('ed')) w = w.slice(0, -2);
  else if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) w = w.slice(0, -1);
  if (w.length > 4 && w.endsWith('e')) w = w.slice(0, -1);
  return w;
}

export function contentTokens(text: string): string[] {
  return normalizeText(text)
    .split(' ')
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t) && !NEGATION_WORDS.has(t))
    .map(stemWord);
}

export function hasNegation(text: string): boolean {
  return normalizeText(text)
    .split(' ')
    .some((t) => NEGATION_WORDS.has(t));
}

interface Scored {
  entry: FlagEntry;
  score: number;
  phrase: boolean;
}

// Token pools are computed once; the library is static.
const ENTRY_TOKENS = new Map<string, Set<string>>(
  FLAG_LIBRARY.map((e) => [e.id, new Set(contentTokens([e.behavior, ...e.keywords].join(' ')))])
);

export function scoreEntry(entry: FlagEntry, input: string, context?: FlagContext): Scored {
  const padded = ` ${normalizeText(input)} `;
  let score = 0;
  let phrase = false;

  for (const keyword of entry.keywords) {
    const k = normalizeText(keyword);
    if (padded.includes(` ${k} `)) {
      phrase = true;
      score = Math.max(score, 10 + k.split(' ').length * 2);
    }
  }

  const pool = ENTRY_TOKENS.get(entry.id) ?? new Set<string>();
  const overlap = new Set(contentTokens(input).filter((t) => pool.has(t))).size;
  score += overlap * 2;

  if (context && entry.contexts.includes(context)) score += 1;
  return { entry, score, phrase };
}

function confidenceFor(best: Scored): MatchConfidence | null {
  if (best.phrase) return 'high';
  if (best.score >= 4) return 'medium';
  if (best.score >= 2) return 'low';
  return null;
}

/** Finds the library entry that best describes a free-text behavior. */
export function checkBehavior(input: string, context?: FlagContext): CheckResult {
  const ranked = FLAG_LIBRARY.map((e) => scoreEntry(e, input, context))
    .filter((s) => s.score >= 2)
    .sort((a, b) => b.score - a.score);

  const best = ranked[0];
  const confidence = best ? confidenceFor(best) : null;
  const negatedGreen =
    !!best && best.entry.verdict === 'green' && !best.phrase && hasNegation(input);
  // A single shared word ("loves dogs" ↔ "love bombing") is too weak to call a verdict,
  // unless the user negated a green flag, which we surface as "the opposite of a green flag".
  const accepted = confidence === 'high' || confidence === 'medium' || negatedGreen;
  const match = best && accepted ? best.entry : null;

  return {
    input: input.trim(),
    match,
    confidence: match ? confidence : null,
    negatedGreen: !!match && negatedGreen,
    alternatives: ranked.slice(match ? 1 : 0, match ? 4 : 3).map((s) => s.entry),
  };
}

export function getEntryById(id: string): FlagEntry | undefined {
  return FLAG_LIBRARY.find((e) => e.id === id);
}

export function filterLibrary(verdict?: Verdict, context?: FlagContext): FlagEntry[] {
  return FLAG_LIBRARY.filter(
    (e) => (!verdict || e.verdict === verdict) && (!context || e.contexts.includes(context))
  );
}

/** Tallies a set of checked behaviors into an overall reading. */
export function summarizeScan(entries: FlagEntry[]): ScanSummary {
  const red = entries.filter((e) => e.verdict === 'red').length;
  const green = entries.filter((e) => e.verdict === 'green').length;
  const depends = entries.filter((e) => e.verdict === 'depends').length;
  const hasSafetyConcern = entries.some((e) => e.safety);
  const base = { red, green, depends, hasSafetyConcern };

  if (entries.length === 0) {
    return { ...base, level: 'empty', title: 'Nothing scanned yet', message: 'Add a few behaviors to see the overall picture.' };
  }
  if (hasSafetyConcern) {
    return {
      ...base,
      level: 'serious',
      title: 'Some of these are serious warning signs',
      message: 'At least one behavior is a recognised sign of controlling or abusive relationships. Green flags elsewhere don’t cancel it out. Consider talking to someone you trust or a support line.',
    };
  }
  if (red >= 2 && red >= green) {
    return {
      ...base,
      level: 'concerning',
      title: 'More red than green',
      message: 'Several warning signs are showing up. Patterns matter more than single moments — talk about them directly and notice whether anything changes.',
    };
  }
  if (red > 0) {
    return {
      ...base,
      level: 'mixed',
      title: 'A mixed picture',
      message: 'There’s good here and something worth addressing. One red flag is a conversation, not necessarily a dealbreaker — the response to that conversation is the real test.',
    };
  }
  return {
    ...base,
    level: 'healthy',
    title: green > 0 ? 'Looking healthy' : 'Mostly “it depends”',
    message:
      green > 0
        ? 'No red flags in what you checked. Keep noticing consistency over time — it is the greenest flag of all.'
        : 'Nothing alarming, but these depend on context. Look at how they are handled rather than the behavior itself.',
  };
}

/** Deterministic PRNG so a quiz deck can be reproduced from its seed. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildQuizDeck(seed: number, size: number, context?: FlagContext): FlagEntry[] {
  const pool = filterLibrary(undefined, context);
  const rand = mulberry32(seed);
  const deck = [...pool];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [deck[i], deck[j]] = [deck[j] as FlagEntry, deck[i] as FlagEntry];
  }
  return deck.slice(0, Math.min(size, deck.length));
}

export function getQuizRank(correct: number, total: number): QuizRank {
  const pct = total === 0 ? 0 : correct / total;
  if (pct >= 0.9) return { title: 'Flag expert', message: 'You read relationship dynamics like a therapist.' };
  if (pct >= 0.7) return { title: 'Sharp eye', message: 'You catch most warning signs — and you know when context matters.' };
  if (pct >= 0.5) return { title: 'Getting there', message: 'Some “depends” cases tripped you up. Read the explanations — the nuance is the point.' };
  return { title: 'Rose-tinted glasses', message: 'Plenty to learn here. Check the explanations for each card.' };
}

export const VERDICT_LABELS: Record<Verdict, string> = {
  red: 'Red flag',
  green: 'Green flag',
  depends: 'It depends',
};
