import {
  ZODIAC_SIGNS,
  ASPECTS,
  ELEMENT_PAIRS,
  MODALITY_PAIRS,
  POLARITY_SCORES,
  SIGN_START_DATES,
} from './constants';
import type {
  Aspect,
  CompatibilityBreakdown,
  CompatibilityResult,
  RankedMatch,
  SignId,
  ZodiacSign,
} from './types';

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

export function getSign(id: SignId): ZodiacSign {
  const sign = ZODIAC_SIGNS.find((s) => s.id === id);
  if (!sign) throw new Error(`Unknown sign: ${id}`);
  return sign;
}

/** Sun sign for a calendar month (1–12) and day, using the common tropical date ranges. */
export function getSignFromDate(month: number, day: number): ZodiacSign {
  // SIGN_START_DATES is ordered by calendar date, starting with Capricorn's Jan part.
  let current: SignId = 'capricorn';
  for (const start of SIGN_START_DATES) {
    if (month > start.month || (month === start.month && day >= start.day)) {
      current = start.id;
    }
  }
  return getSign(current);
}

/** Distance between two signs around the wheel: 0 (same sign) to 6 (opposite). */
export function getSignDistance(a: ZodiacSign, b: ZodiacSign): number {
  const diff = Math.abs(a.index - b.index);
  return Math.min(diff, 12 - diff);
}

export function getAspect(a: ZodiacSign, b: ZodiacSign): Aspect {
  const distance = getSignDistance(a, b);
  const aspect = ASPECTS[distance];
  if (!aspect) throw new Error(`No aspect for distance ${distance}`);
  return aspect;
}

const pairKey = (x: string, y: string) => [x, y].sort().join('-');

export function getElementPair(a: ZodiacSign, b: ZodiacSign) {
  const pair = ELEMENT_PAIRS[pairKey(a.element, b.element)];
  if (!pair) throw new Error('Missing element pair');
  return pair;
}

export function getModalityPair(a: ZodiacSign, b: ZodiacSign) {
  const pair = MODALITY_PAIRS[pairKey(a.modality, b.modality)];
  if (!pair) throw new Error('Missing modality pair');
  return pair;
}

export function getPolarityScore(a: ZodiacSign, b: ZodiacSign): number {
  return a.polarity === b.polarity ? POLARITY_SCORES.same : POLARITY_SCORES.different;
}

/**
 * Weighted blend of the three classical factors. Each dimension leans on the factor
 * astrologers associate with it: attraction on the aspect, friendship on the element,
 * communication on the modality (how each sign acts and adapts).
 */
export function calculateBreakdown(a: ZodiacSign, b: ZodiacSign): CompatibilityBreakdown {
  const aspect = getAspect(a, b).score;
  const element = getElementPair(a, b).score;
  const modality = getModalityPair(a, b).score;
  const polarity = getPolarityScore(a, b);
  const airBonus = a.element === 'air' || b.element === 'air' ? 6 : 0;

  return {
    love: Math.round(clamp(0.45 * aspect + 0.35 * element + 0.2 * polarity, 1, 99)),
    friendship: Math.round(clamp(0.45 * element + 0.3 * aspect + 0.25 * modality, 1, 99)),
    communication: Math.round(
      clamp(0.4 * modality + 0.35 * aspect + 0.25 * element + airBonus, 1, 99)
    ),
    longTerm: Math.round(clamp(0.35 * element + 0.35 * modality + 0.3 * aspect, 1, 99)),
  };
}

export function getTier(score: number): { tier: string; headline: string } {
  if (score >= 85) return { tier: 'Cosmic match', headline: 'An easy, natural flow between you.' };
  if (score >= 74) return { tier: 'Strong match', headline: 'Plenty of common ground and real spark.' };
  if (score >= 63) return { tier: 'Good with effort', headline: 'Different styles that can complement each other.' };
  if (score >= 52) return { tier: 'Growth match', headline: 'Friction that teaches you both something.' };
  return { tier: 'Challenging match', headline: 'Very different wiring — patience is the secret.' };
}

export function calculateCompatibility(aId: SignId, bId: SignId): CompatibilityResult {
  const a = getSign(aId);
  const b = getSign(bId);
  const aspect = getAspect(a, b);
  const element = getElementPair(a, b);
  const modality = getModalityPair(a, b);
  const polarity = getPolarityScore(a, b);
  const breakdown = calculateBreakdown(a, b);
  const overall = Math.round(
    (breakdown.love + breakdown.friendship + breakdown.communication + breakdown.longTerm) / 4
  );
  const { tier, headline } = getTier(overall);

  return {
    a,
    b,
    overall,
    tier,
    headline,
    breakdown,
    aspect,
    factors: [
      {
        label: `Aspect: ${aspect.name} (${aspect.degrees}°)`,
        score: aspect.score,
        explanation: aspect.summary,
      },
      {
        label: `Elements: ${cap(a.element)} + ${cap(b.element)}`,
        score: element.score,
        explanation: element.summary,
      },
      {
        label: `Modalities: ${cap(a.modality)} + ${cap(b.modality)}`,
        score: modality.score,
        explanation: modality.summary,
      },
      {
        label: `Polarity: ${polarityLabel(a)} + ${polarityLabel(b)}`,
        score: polarity,
        explanation:
          a.polarity === b.polarity
            ? 'You share the same polarity, so your basic energy (outgoing or inward) runs at a similar pace.'
            : 'One of you is outward-facing and the other inward-facing — a classic push-and-pull dynamic.',
      },
    ],
    strengths: [aspect.strength, element.strength, modality.strength],
    challenges: [aspect.challenge, element.challenge, modality.challenge],
    tip: aspect.tip,
  };
}

/** Every sign ranked by overall compatibility with `id`, best first. */
export function rankMatches(id: SignId): RankedMatch[] {
  return ZODIAC_SIGNS.map((sign) => {
    const result = calculateCompatibility(id, sign.id);
    return { sign, overall: result.overall, aspect: result.aspect.id };
  }).sort((x, y) => y.overall - x.overall || x.sign.index - y.sign.index);
}

export function formatShareText(result: CompatibilityResult): string {
  return [
    `${result.a.symbol} ${result.a.name} × ${result.b.symbol} ${result.b.name}: ${result.overall}% — ${result.tier}`,
    `Love ${result.breakdown.love}% · Friendship ${result.breakdown.friendship}% · Communication ${result.breakdown.communication}% · Long-term ${result.breakdown.longTerm}%`,
    `${result.aspect.name} (${result.aspect.degrees}°), ${cap(result.a.element)} + ${cap(result.b.element)}`,
  ].join('\n');
}

function cap(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function polarityLabel(sign: ZodiacSign): string {
  return sign.polarity === 'yang' ? 'Outgoing' : 'Receptive';
}
