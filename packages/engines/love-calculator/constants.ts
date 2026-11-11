export const TOOL_METADATA = {
  title: 'Love Calculator',
  description:
    'Calculate love compatibility between two people based on their names. Get a deterministic score, match analysis, and compatibility breakdown instantly.',
  slug: 'love-calculator',
  category: 'fun-games',
};

export const TOOL_FAQS = [
  {
    question: 'How does the Love Calculator calculate compatibility?',
    answer:
      'The Love Calculator uses a deterministic algorithm based on the characters in your names to calculate compatibility. This ensures that the same two names will always produce the same love compatibility result.',
  },
  {
    question: 'Is my personal data saved when using the Love Calculator?',
    answer:
      'No. The calculation is performed entirely client-side in your web browser. None of your names or input data are sent to any server or stored anywhere.',
  },
  {
    question: 'Can the love score change if I write the names in a different order?',
    answer:
      'No. The algorithm automatically sorts the names alphabetically before processing, ensuring that Alice & Bob yields the exact same percentage and breakdown as Bob & Alice.',
  },
  {
    question: 'What is the history behind love calculation tests?',
    answer:
      'Conceptually, name-based compatibility tests have existed for centuries, originating from numerology and gematria. In these traditional systems, letters are converted into numeric values to examine cosmic compatibility. Our tool updates this classic concept into a modern digital experience.',
  },
  {
    question: 'How should I interpret a low compatibility score?',
    answer:
      'A low compatibility score is purely random and meant for entertainment purposes. Human relationships are built on communication, trust, shared values, and mutual respect, none of which can be predicted by name letter analysis.',
  },
  {
    question: 'Does name capitalization affect the calculation result?',
    answer:
      'No, our engine normalizes all inputs by converting them to lowercase and removing spaces before counting the letters. Capital letters, extra spaces, or special characters will not alter the calculated score.',
  },
];

export const TOOL_ABOUT = [
  'The Love Calculator is a light-hearted online game that calculates a playful relationship compatibility between two individuals using their names. It provides a modern spin on classic matchmaking quizzes, offering users a clean, secure, and instant compatibility forecast.',
  'By evaluating the unique characters of both names client-side, the engine assigns scores across four core relationship dimensions: Trust & Loyalty, Communication & Harmony, Chemistry & Passion, and Shared Values. Combined, these values generate an overall compatibility percentage accompanied by a customized forecast description.',
  'Historically, name matching dates back to the study of numerology, where names were believed to carry specific energy frequencies. This digital calculator models that nostalgic concept using deterministic letter matching algorithms rather than random numbers, meaning the results for any two names remain completely consistent.',
  'Importantly, privacy and security are central to Jumpytools. This tool is built entirely client-side, meaning all calculations occur within your browser. No personal data, names, or results are sent to external servers, ensuring your inputs remain 100% private.',
  'Please note that this tool is created purely for entertainment purposes. Real-world relationships depend on emotional intelligence, shared effort, and personal connection, which cannot be modeled by algorithms.',
  'How the score is actually produced:',
  'To be completely transparent: the score is not based on astrology, psychology, or any real measure of compatibility. Both names are lowercased, trimmed, and sorted alphabetically, then joined and run through a simple hash function. Different starting values (seeds) for the same hash give the overall score and the four category scores. Because the calculation is deterministic, the same pair of names always produces the same result, and the order you type the names in does not matter. Changing a single letter, such as using a nickname instead of a full name, gives a completely different result.',
  'Ways people enjoy it:',
  'The Love Calculator works best as an icebreaker: at parties, in group chats, or as a quick game with friends where everyone tests their names against celebrities or fictional characters. Teachers sometimes use name games like this to show students how simple algorithms can produce results that feel meaningful, which is a fun introduction to how hash functions work.',
];

