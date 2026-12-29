import type { Aspect, PairInfo, SignId, ZodiacSign } from './types';

export const TOOL_METADATA = {
  title: 'Zodiac Compatibility Calculator',
  description:
    'Check zodiac compatibility between any two signs. See love, friendship and communication scores with the astrology behind them: aspects, elements and modalities.',
  slug: 'zodiac-compatibility',
  category: 'fun-games',
  fullWidth: true,
};

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { id: 'aries', name: 'Aries', symbol: '♈\uFE0E', index: 0, element: 'fire', modality: 'cardinal', polarity: 'yang', ruler: 'Mars', dates: 'Mar 21 – Apr 19', traits: ['Bold', 'Direct', 'Impatient'] },
  { id: 'taurus', name: 'Taurus', symbol: '♉\uFE0E', index: 1, element: 'earth', modality: 'fixed', polarity: 'yin', ruler: 'Venus', dates: 'Apr 20 – May 20', traits: ['Steady', 'Sensual', 'Stubborn'] },
  { id: 'gemini', name: 'Gemini', symbol: '♊\uFE0E', index: 2, element: 'air', modality: 'mutable', polarity: 'yang', ruler: 'Mercury', dates: 'May 21 – Jun 20', traits: ['Curious', 'Witty', 'Restless'] },
  { id: 'cancer', name: 'Cancer', symbol: '♋\uFE0E', index: 3, element: 'water', modality: 'cardinal', polarity: 'yin', ruler: 'Moon', dates: 'Jun 21 – Jul 22', traits: ['Caring', 'Protective', 'Moody'] },
  { id: 'leo', name: 'Leo', symbol: '♌\uFE0E', index: 4, element: 'fire', modality: 'fixed', polarity: 'yang', ruler: 'Sun', dates: 'Jul 23 – Aug 22', traits: ['Warm', 'Expressive', 'Proud'] },
  { id: 'virgo', name: 'Virgo', symbol: '♍\uFE0E', index: 5, element: 'earth', modality: 'mutable', polarity: 'yin', ruler: 'Mercury', dates: 'Aug 23 – Sep 22', traits: ['Thoughtful', 'Practical', 'Critical'] },
  { id: 'libra', name: 'Libra', symbol: '♎\uFE0E', index: 6, element: 'air', modality: 'cardinal', polarity: 'yang', ruler: 'Venus', dates: 'Sep 23 – Oct 22', traits: ['Charming', 'Fair', 'Indecisive'] },
  { id: 'scorpio', name: 'Scorpio', symbol: '♏\uFE0E', index: 7, element: 'water', modality: 'fixed', polarity: 'yin', ruler: 'Pluto (traditionally Mars)', dates: 'Oct 23 – Nov 21', traits: ['Intense', 'Loyal', 'Private'] },
  { id: 'sagittarius', name: 'Sagittarius', symbol: '♐\uFE0E', index: 8, element: 'fire', modality: 'mutable', polarity: 'yang', ruler: 'Jupiter', dates: 'Nov 22 – Dec 21', traits: ['Adventurous', 'Honest', 'Blunt'] },
  { id: 'capricorn', name: 'Capricorn', symbol: '♑\uFE0E', index: 9, element: 'earth', modality: 'cardinal', polarity: 'yin', ruler: 'Saturn', dates: 'Dec 22 – Jan 19', traits: ['Ambitious', 'Disciplined', 'Reserved'] },
  { id: 'aquarius', name: 'Aquarius', symbol: '♒\uFE0E', index: 10, element: 'air', modality: 'fixed', polarity: 'yang', ruler: 'Uranus (traditionally Saturn)', dates: 'Jan 20 – Feb 18', traits: ['Original', 'Independent', 'Detached'] },
  { id: 'pisces', name: 'Pisces', symbol: '♓\uFE0E', index: 11, element: 'water', modality: 'mutable', polarity: 'yin', ruler: 'Neptune (traditionally Jupiter)', dates: 'Feb 19 – Mar 20', traits: ['Dreamy', 'Empathetic', 'Escapist'] },
];

/** First day of each sign in calendar order. Dates before Jan 20 fall in Capricorn. */
export const SIGN_START_DATES: { id: SignId; month: number; day: number }[] = [
  { id: 'aquarius', month: 1, day: 20 },
  { id: 'pisces', month: 2, day: 19 },
  { id: 'aries', month: 3, day: 21 },
  { id: 'taurus', month: 4, day: 20 },
  { id: 'gemini', month: 5, day: 21 },
  { id: 'cancer', month: 6, day: 21 },
  { id: 'leo', month: 7, day: 23 },
  { id: 'virgo', month: 8, day: 23 },
  { id: 'libra', month: 9, day: 23 },
  { id: 'scorpio', month: 10, day: 23 },
  { id: 'sagittarius', month: 11, day: 22 },
  { id: 'capricorn', month: 12, day: 22 },
];

export const ELEMENT_INFO = {
  fire: { label: 'Fire', color: '#F97316', description: 'Energy, passion and initiative' },
  earth: { label: 'Earth', color: '#65A30D', description: 'Stability, practicality and patience' },
  air: { label: 'Air', color: '#0EA5E9', description: 'Ideas, conversation and social ease' },
  water: { label: 'Water', color: '#6366F1', description: 'Emotion, intuition and depth' },
} as const;

/** Indexed by the number of signs apart (0–6). */
export const ASPECTS: Aspect[] = [
  {
    id: 'conjunction',
    name: 'Conjunction',
    distance: 0,
    degrees: 0,
    score: 76,
    summary: 'Same sign. You recognise yourselves in each other, which feels instantly familiar.',
    strength: 'You understand each other’s motives without needing to explain them.',
    challenge: 'You share the same blind spots, so nobody balances the other out.',
    tip: 'Deliberately bring different friends, hobbies and opinions into the relationship so it does not become an echo chamber.',
  },
  {
    id: 'semi-sextile',
    name: 'Semi-sextile',
    distance: 1,
    degrees: 30,
    score: 58,
    summary: 'Neighbouring signs. Each sign is in many ways a reaction to the one before it, so you see the world from slightly different angles.',
    strength: 'Each of you has what the other is still learning.',
    challenge: 'Small differences in pace and priorities can quietly irritate.',
    tip: 'Name the differences out loud early — they are easier to laugh about than to silently resent.',
  },
  {
    id: 'sextile',
    name: 'Sextile',
    distance: 2,
    degrees: 60,
    score: 82,
    summary: 'Two signs apart with compatible elements. Classical astrology calls this an easy, opportunity-rich connection.',
    strength: 'Conversation flows and you naturally encourage each other’s plans.',
    challenge: 'Because it feels easy, you may skip the harder conversations.',
    tip: 'Use the easy rapport to talk about the awkward topics (money, family, future) before they become problems.',
  },
  {
    id: 'square',
    name: 'Square',
    distance: 3,
    degrees: 90,
    score: 46,
    summary: 'Three signs apart. Same modality, clashing elements: both of you want to act, but in different ways.',
    strength: 'Real chemistry and tension that keeps things interesting.',
    challenge: 'Power struggles — both of you push and neither likes to yield.',
    tip: 'Agree on who leads which area of life so you stop competing for the same steering wheel.',
  },
  {
    id: 'trine',
    name: 'Trine',
    distance: 4,
    degrees: 120,
    score: 92,
    summary: 'Four signs apart, sharing the same element. Traditionally the most harmonious aspect.',
    strength: 'You share core values and a similar emotional temperature.',
    challenge: 'Comfort can slide into complacency or boredom.',
    tip: 'Keep planning new experiences together — harmony needs fresh fuel.',
  },
  {
    id: 'quincunx',
    name: 'Quincunx',
    distance: 5,
    degrees: 150,
    score: 42,
    summary: 'Five signs apart. You share no element, modality or polarity, so you are wired very differently.',
    strength: 'You can expose each other to genuinely new ways of living.',
    challenge: 'Constant adjustment — what feels natural to one feels strange to the other.',
    tip: 'Stay curious instead of corrective: ask why the other person does it that way before suggesting your way.',
  },
  {
    id: 'opposition',
    name: 'Opposition',
    distance: 6,
    degrees: 180,
    score: 70,
    summary: 'Opposite sides of the wheel. Complementary elements and the same modality: a strong “opposites attract” pull.',
    strength: 'Each of you supplies the quality the other lacks.',
    challenge: 'Swings between intense attraction and frustration.',
    tip: 'Treat your differences as a team skill set, not as a debate to win.',
  },
];

/** Keys are the two elements sorted alphabetically and joined with "-". */
export const ELEMENT_PAIRS: Record<string, PairInfo> = {
  'fire-fire': {
    score: 90,
    summary: 'Two fire signs: enthusiastic, spontaneous and quick to act.',
    strength: 'Shared excitement — you hype each other up.',
    challenge: 'Tempers can flare at the same moment.',
  },
  'earth-earth': {
    score: 90,
    summary: 'Two earth signs: grounded, loyal and focused on building something real.',
    strength: 'Reliability — you both show up and follow through.',
    challenge: 'Routines can harden into ruts.',
  },
  'air-air': {
    score: 88,
    summary: 'Two air signs: endless conversation, ideas and social life.',
    strength: 'Mental connection — you never run out of things to talk about.',
    challenge: 'You may intellectualise feelings instead of expressing them.',
  },
  'water-water': {
    score: 92,
    summary: 'Two water signs: deep emotional understanding and intuition.',
    strength: 'Emotional safety — you feel understood without words.',
    challenge: 'Moods can amplify when you are both low.',
  },
  'air-fire': {
    score: 85,
    summary: 'Air feeds fire: ideas meet energy, and both love freedom and fun.',
    strength: 'Adventure and lively debate.',
    challenge: 'Neither is great at slowing down or handling the boring details.',
  },
  'earth-water': {
    score: 85,
    summary: 'Water nourishes earth: emotional depth meets practical care.',
    strength: 'A nurturing, secure bond.',
    challenge: 'Earth can seem unemotional to water; water can seem irrational to earth.',
  },
  'earth-fire': {
    score: 48,
    summary: 'Fire wants to move now; earth wants to plan first.',
    strength: 'Fire brings excitement, earth brings follow-through.',
    challenge: 'Fire feels held back; earth feels rushed.',
  },
  'fire-water': {
    score: 40,
    summary: 'Fire’s directness meets water’s sensitivity — steam, in both senses.',
    strength: 'Intense attraction and passion.',
    challenge: 'Blunt words can hurt more than fire intends.',
  },
  'air-water': {
    score: 46,
    summary: 'Air thinks about feelings; water feels them.',
    strength: 'Air helps water put emotions into words.',
    challenge: 'Water may feel that air is detached or unavailable.',
  },
  'air-earth': {
    score: 44,
    summary: 'Air lives in ideas; earth lives in results.',
    strength: 'Ideas plus execution can be a powerful team.',
    challenge: 'Earth may see air as flaky; air may see earth as rigid.',
  },
};

/** Keys are the two modalities sorted alphabetically and joined with "-". */
export const MODALITY_PAIRS: Record<string, PairInfo> = {
  'cardinal-cardinal': {
    score: 55,
    summary: 'Two cardinal signs: both of you like to start things and lead.',
    strength: 'Ambitious, energetic team that gets things moving.',
    challenge: 'Two captains on one ship.',
  },
  'fixed-fixed': {
    score: 50,
    summary: 'Two fixed signs: both of you are loyal, determined and hard to move.',
    strength: 'Deep commitment once you choose each other.',
    challenge: 'Standoffs — neither likes to back down.',
  },
  'mutable-mutable': {
    score: 68,
    summary: 'Two mutable signs: flexible, adaptable and open to change.',
    strength: 'Easygoing — you bend around each other.',
    challenge: 'Nobody makes the final decision.',
  },
  'cardinal-fixed': {
    score: 72,
    summary: 'The cardinal sign starts things and the fixed sign sees them through.',
    strength: 'A natural division between starting and sustaining.',
    challenge: 'Cardinal may find fixed slow to accept change.',
  },
  'cardinal-mutable': {
    score: 76,
    summary: 'The cardinal sign leads and the mutable sign adapts.',
    strength: 'Decisions get made without a fight.',
    challenge: 'The mutable partner may quietly give in too often.',
  },
  'fixed-mutable': {
    score: 70,
    summary: 'The fixed sign provides structure; the mutable sign provides flexibility.',
    strength: 'Stability with room to change plans.',
    challenge: 'Fixed may read mutable as inconsistent.',
  },
};

export const POLARITY_SCORES = { same: 75, different: 62 } as const;

export const TOOL_FAQS = [
  {
    question: 'How is the zodiac compatibility score calculated?',
    answer:
      'The score is not random and does not depend on names. It combines four classical astrology factors: the aspect (the angle between the two signs on the zodiac wheel), the element pairing (fire, earth, air, water), the modality pairing (cardinal, fixed, mutable) and polarity. Each factor has a fixed score, and the love, friendship, communication and long-term percentages are weighted blends of them. The “How we calculated this” panel shows every factor, so the same two signs always give the same result.',
  },
  {
    question: 'Which zodiac signs are most compatible?',
    answer:
      'In this model, signs that share an element and sit 120° apart (a trine) score highest: for example Aries, Leo and Sagittarius (fire) or Cancer, Scorpio and Pisces (water). Sextiles — signs 60° apart with compatible elements such as fire and air, or earth and water — come next. Use the “Rank all 12 matches” list to see every sign ordered for your own sign.',
  },
  {
    question: 'Are opposite signs compatible?',
    answer:
      'Often, yes. Opposite signs (180° apart, such as Aries and Libra or Taurus and Scorpio) always share a modality and have complementary elements, which is why astrologers describe the opposition as an “opposites attract” connection. It scores in the upper-middle range here: strong attraction, with some push-and-pull.',
  },
  {
    question: 'I don’t know my sign. Can I find it from my birthday?',
    answer:
      'Yes. Use the birthday finder above each sign selector and enter your month and day. The tool uses the standard tropical date ranges (for example Leo is July 23 – August 22). If you were born on the first or last day of a sign, your exact sun sign depends on the year and time of birth, because the Sun changes sign at a slightly different moment each year.',
  },
  {
    question: 'Is zodiac compatibility scientifically proven?',
    answer:
      'No. Controlled studies, including a well-known double-blind test published in Nature in 1985, have not found that astrology predicts personality or relationship outcomes. This calculator is meant for entertainment and self-reflection. What actually predicts relationship success — communication, shared values, how you handle conflict — is covered in the strengths, challenges and tips sections, which are useful advice for any couple.',
  },
  {
    question: 'Why do sun signs alone not tell the whole story?',
    answer:
      'Astrologers who work with full birth charts compare the Moon, Venus, Mars and rising signs as well as the Sun sign, so two people with a “bad” sun-sign match can still score well in a full synastry reading. This tool deliberately uses sun signs only, because that is the information most people know.',
  },
];

export const TOOL_ABOUT = [
  'Most zodiac compatibility checkers online give you a percentage with no explanation, and many of them simply generate a number from your names or at random. This calculator does the opposite. It uses the same building blocks astrologers have used for centuries to compare signs — aspects, elements, modalities and polarity — and shows you exactly how each one contributes to the final score. Pick two signs, or let the birthday finder work out the sign for you, and you get an overall match plus separate love, friendship, communication and long-term scores.',
  'How the score works:',
  'The twelve signs sit around a 360° wheel, 30° apart. The angle between two signs is called an aspect. Signs four apart (120°, a trine) share an element and are traditionally the easiest match; signs two apart (60°, a sextile) have friendly elements; signs three apart (90°, a square) share a modality but have clashing elements, which astrology associates with tension and chemistry; signs five apart (150°, a quincunx) share nothing at all. Each sign also belongs to one of four elements — fire, earth, air or water — that describe its temperament, and one of three modalities — cardinal, fixed or mutable — that describe how it acts and handles change. The calculator gives each of these pairings a fixed score and blends them with different weights for each dimension: love leans on the aspect, friendship on the element, and communication on the modality.',
  'What makes this tool different:',
  'Because every number is derived from the same transparent rules, the results are consistent and you can check them yourself. The zodiac wheel diagram draws the line between your two signs so you can see the aspect, the ranking list shows all twelve matches for your sign from best to most challenging, and each result comes with concrete strengths, friction points and a practical tip. Those tips are deliberately written as ordinary relationship advice — talk about difficult topics early, agree who leads what, stay curious about differences — so they are useful whether or not you believe in astrology.',
  'A note on accuracy:',
  'Astrology is a cultural tradition, not a science. Controlled studies have not found that sun signs predict personality or whether a relationship will last, and real compatibility depends on communication, respect and shared values far more than birthdays. Treat the result as a fun conversation starter, not as a reason to start or end a relationship. Everything runs in your browser: the signs and birthdays you enter are never sent to a server or stored.',
];

// Practical content rendered by the web ToolLayout. Example outputs were produced by this engine.
export const TOOL_GUIDE = {
  steps: [
    'Choose the first sign, or enter a birthday in the finder to select it automatically.',
    'Choose the second sign the same way.',
    'Read the overall score and the four dimension scores (love, friendship, communication, long-term).',
    'Open “How we calculated this” to see the aspect, element, modality and polarity behind the numbers.',
    'Use “Rank all 12 matches” to see every sign ordered for your sign, or copy the result to share it.',
  ],
  examples: [
    {
      title: 'Two fire signs in a trine',
      input: 'Leo + Sagittarius',
      output: 'Overall: 85% — Cosmic match\nLove 88% · Friendship 86% · Communication 83% · Long-term 84%\nAspect: Trine (120°)',
      explanation: 'Both are fire signs four places apart, the highest-scoring aspect and element pairing in the model.',
    },
    {
      title: 'Opposite signs',
      input: 'Taurus + Scorpio',
      output: 'Overall: 71% — Good with effort\nLove 76% · Friendship 72% · Communication 66% · Long-term 68%\nAspect: Opposition (180°)',
      explanation: 'Earth and water complement each other, but two fixed signs can get stuck in standoffs, which pulls communication down.',
    },
    {
      title: 'A square',
      input: 'Aries + Cancer',
      output: 'Overall: 47% — Challenging match\nLove 47% · Friendship 46% · Communication 48% · Long-term 47%\nAspect: Square (90°)',
      explanation: 'Both are cardinal (both want to lead) and fire clashes with water, so every factor lands in the lower range.',
    },
  ],
  pitfalls: [
    {
      problem: 'Your birthday is on the cusp (first or last day of a sign)',
      fix: 'The exact moment the Sun changes sign shifts by up to a day between years. If you were born on a boundary date, check an ephemeris or a birth-chart calculator with your birth year and time.',
    },
    {
      problem: 'A low score for you and your partner',
      fix: 'Sun signs ignore almost everything that matters in a real relationship. Read the challenges and tip as conversation prompts, not a verdict.',
    },
    {
      problem: 'Different websites give different scores',
      fix: 'There is no single official formula. This tool publishes its rules in the breakdown panel so you can see why a pairing scores the way it does.',
    },
  ],
};
