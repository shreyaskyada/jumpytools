import { STOP_WORDS } from './constants';
import { DensityItem } from './types';

export function getWordDensity(text: string, excludeStopWords: boolean): { densityArray: DensityItem[]; targetCount: number } {
  const words = text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s']/gu, '')
    .split(/\s+/)
    .filter((w) => w.length > 1 && !/^\d+$/.test(w));

  const freqMap: Record<string, number> = {};
  let targetCount = 0;

  words.forEach((word) => {
    if (excludeStopWords && STOP_WORDS.has(word)) return;
    freqMap[word] = (freqMap[word] || 0) + 1;
    targetCount++;
  });

  const densityArray = Object.entries(freqMap)
    .map(([word, freq]) => ({
      word,
      freq,
      percentage: targetCount > 0 ? ((freq / targetCount) * 100).toFixed(1) : '0',
    }))
    .sort((a, b) => b.freq - a.freq)
    .slice(0, 8);

  return { densityArray, targetCount };
}

type SegmenterLike = { segment: (input: string) => Iterable<{ segment: string; isWordLike?: boolean }> };

function getSegmenter(granularity: 'grapheme' | 'word'): SegmenterLike | null {
  const Seg = (Intl as unknown as { Segmenter?: new (locale?: string, options?: { granularity: string }) => SegmenterLike })
    .Segmenter;
  return Seg ? new Seg(undefined, { granularity }) : null;
}

/** Counts user-perceived characters, so an emoji or an accented letter counts as one. */
export function countCharacters(text: string): number {
  const segmenter = getSegmenter('grapheme');
  if (!segmenter) return Array.from(text).length;
  return Array.from(segmenter.segment(text)).length;
}

// Scripts written without spaces between words
const NO_SPACE_SCRIPT = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Thai}\p{Script=Lao}\p{Script=Khmer}\p{Script=Myanmar}]/u;

/** Counts words. Space-separated tokens count once; Chinese, Japanese and Thai runs are segmented. */
export function countWords(text: string): number {
  const segmenter = getSegmenter('word');
  let count = 0;
  for (const token of text.split(/\s+/)) {
    if (!/[\p{L}\p{N}]/u.test(token)) continue;
    if (segmenter && NO_SPACE_SCRIPT.test(token)) {
      for (const part of segmenter.segment(token)) if (part.isWordLike) count++;
    } else {
      count++;
    }
  }
  return count;
}

// Words that end with a period without ending a sentence
const ABBREVIATIONS = new Set([
  'mr', 'mrs', 'ms', 'dr', 'prof', 'sr', 'jr', 'st', 'mt', 'vs', 'etc', 'e.g', 'i.e', 'cf', 'al',
  'inc', 'ltd', 'co', 'corp', 'no', 'nos', 'fig', 'figs', 'approx', 'dept', 'est', 'vol', 'p', 'pp',
  'jan', 'feb', 'mar', 'apr', 'jun', 'jul', 'aug', 'sep', 'sept', 'oct', 'nov', 'dec', 'a.m', 'p.m', 'u.s',
]);

/**
 * Counts sentences. A sentence ends at ".", "!" or "?" followed by whitespace or the end of the
 * text (or at 。！？), except after common abbreviations and initials such as "Mr." or "J.".
 * Text at the end of a paragraph without closing punctuation still counts as a sentence.
 */
export function countSentences(text: string): number {
  let count = 0;
  for (const paragraph of text.split(/\n\s*\n/)) {
    const tokens = paragraph.split(/\s+/).filter(Boolean);
    let open = false;
    tokens.forEach((token, index) => {
      const cjkEnds = (token.match(/[。！？]+(?!$)/g) || []).length;
      count += cjkEnds;
      if (/[\p{L}\p{N}]/u.test(token)) open = true;
      const bare = token.replace(/["'\u201d\u2019)\]]+$/, '');
      if (!/[.!?。！？]$/.test(bare)) return;
      const isLast = index === tokens.length - 1;
      if (/[^.]\.$/.test(bare) && !isLast) {
        const word = bare.slice(0, -1).replace(/^["'([\u201c\u2018]+/, '').toLowerCase();
        if (ABBREVIATIONS.has(word) || /^\p{L}$/u.test(word)) return;
      }
      if (open) count++;
      open = false;
    });
    if (open) count++;
  }
  return count;
}

export interface TextStats {
  charCountWithSpaces: number;
  charCountWithoutSpaces: number;
  wordCount: number;
  sentenceCount: number;
  paragraphCount: number;
  avgWordLength: string;
  avgSentenceLength: string;
  readingTimeMinutes: number;
  speakingTimeMinutes: number;
}

export function analyzeText(text: string): TextStats {
  const charCountWithSpaces = countCharacters(text);
  const charCountWithoutSpaces = countCharacters(text.replace(/\s/g, ''));
  const wordCount = countWords(text);
  const sentenceCount = countSentences(text);
  const paragraphCount = text.split(/\n+/).filter((p) => p.trim().length > 0).length;

  return {
    charCountWithSpaces,
    charCountWithoutSpaces,
    wordCount,
    sentenceCount,
    paragraphCount,
    avgWordLength: wordCount > 0 ? (charCountWithoutSpaces / wordCount).toFixed(1) : '0.0',
    avgSentenceLength: sentenceCount > 0 ? (wordCount / sentenceCount).toFixed(1) : '0.0',
    readingTimeMinutes: wordCount > 0 ? Math.ceil(wordCount / 200) : 0,
    speakingTimeMinutes: wordCount > 0 ? Math.ceil(wordCount / 130) : 0,
  };
}
