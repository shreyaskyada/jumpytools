export type SignId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpio'
  | 'sagittarius'
  | 'capricorn'
  | 'aquarius'
  | 'pisces';

export type Element = 'fire' | 'earth' | 'air' | 'water';
export type Modality = 'cardinal' | 'fixed' | 'mutable';
export type Polarity = 'yang' | 'yin';

export interface ZodiacSign {
  id: SignId;
  name: string;
  symbol: string;
  /** Position on the wheel, 0 = Aries … 11 = Pisces. */
  index: number;
  element: Element;
  modality: Modality;
  polarity: Polarity;
  ruler: string;
  /** Human-readable date range, e.g. "Mar 21 – Apr 19". */
  dates: string;
  traits: string[];
}

export type AspectId =
  | 'conjunction'
  | 'semi-sextile'
  | 'sextile'
  | 'square'
  | 'trine'
  | 'quincunx'
  | 'opposition';

export interface Aspect {
  id: AspectId;
  name: string;
  /** Number of signs apart on the wheel (0–6). */
  distance: number;
  /** Angle between the signs in degrees (distance × 30). */
  degrees: number;
  score: number;
  summary: string;
  strength: string;
  challenge: string;
  tip: string;
}

/** Description of how two elements or two modalities combine. */
export interface PairInfo {
  score: number;
  summary: string;
  strength: string;
  challenge: string;
}

export interface ScoreFactor {
  label: string;
  score: number;
  explanation: string;
}

export interface CompatibilityBreakdown {
  love: number;
  friendship: number;
  communication: number;
  longTerm: number;
}

export interface CompatibilityResult {
  a: ZodiacSign;
  b: ZodiacSign;
  overall: number;
  tier: string;
  headline: string;
  breakdown: CompatibilityBreakdown;
  aspect: Aspect;
  factors: ScoreFactor[];
  strengths: string[];
  challenges: string[];
  tip: string;
}

export interface RankedMatch {
  sign: ZodiacSign;
  overall: number;
  aspect: AspectId;
}
