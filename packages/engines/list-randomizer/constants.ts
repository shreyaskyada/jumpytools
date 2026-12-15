export const SAMPLE_TEXT = `Apple
Banana
Cherry
Date
Elderberry
Fig
Grape`;

export const TOOL_METADATA = {
  title: 'List Randomizer',
  description: 'Shuffle and randomize lists instantly. Great for generating random selections or unbiased ordering.',
  slug: 'list-randomizer',
  category: 'text-content',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The List Randomizer shuffles a list into a random order. Paste items separated by new lines, commas, or semicolons, and the tool returns the same items rearranged, using the same separator. It is a quick way to decide presentation order, split people into teams, randomize survey answer options, create a fair rota, or shuffle a playlist or reading list.',
  'How the shuffle works:',
  'The tool uses the Fisher–Yates shuffle (also called the Knuth shuffle). It walks through the list from the last item to the first and swaps each item with a randomly chosen item at or before its position. This is the standard algorithm for shuffling because every possible ordering of the list is equally likely. A common mistake in hand-written shuffles, sorting by a random number, produces biased results; Fisher–Yates does not.',
  'Choosing a separator:',
  'Use new lines for names copied from a spreadsheet column or a document, commas for inline lists like "red, green, blue", and semicolons when your items themselves contain commas, such as addresses or "Last, First" names. Leading and trailing spaces around items are cleaned up, and empty items are ignored, so a stray blank line does not become an empty entry.',
  'Practical uses:',
  'Teachers shuffle student names to set the order for presentations. Meeting organizers randomize speaking order so the same person is not always first. Researchers shuffle answer options or the order of questions to reduce order bias. Gamers and quiz hosts shuffle questions or players. To make teams, shuffle the list and then split it into consecutive groups of the size you need.',
  'Limits:',
  'The shuffle uses the browser\'s standard random generator, which is fine for everyday fairness but not designed for cryptographic or regulated purposes such as official prize draws.',
];

export const TOOL_FAQS = [
  {
    question: 'Is the shuffle truly random?',
    answer: 'It uses the Fisher–Yates algorithm, which gives every possible ordering the same probability, combined with the browser\'s built-in random number generator. That is fair for everyday use. It is not intended for regulated draws or security purposes.',
  },
  {
    question: 'Which separator should I use?',
    answer: 'New line for lists copied from a column, comma for short inline lists, and semicolon when items already contain commas, such as "Smith, John". The output uses the same separator as the input.',
  },
  {
    question: 'How do I split a list into random teams?',
    answer: 'Shuffle the list, then take the first N items as team 1, the next N as team 2, and so on. Because the order is random, the teams are random too.',
  },
  {
    question: 'Will duplicate items be removed?',
    answer: 'No. Every item you enter stays in the list. If you need to remove duplicates first, use the "remove duplicate lines" option in the Case Converter.',
  },
  {
    question: 'Why does shuffling again give a different order?',
    answer: 'Each shuffle is independent. Running it again produces a new random order, which is expected behavior.',
  },
  {
    question: 'Can I shuffle numbers instead of names?',
    answer: 'Yes, any text works. If you need random numbers from a range rather than shuffling your own list, the Random Number Generator is a better fit.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Paste your items into Input List, or click Load Sample.",
    "Choose how items are separated: Newlines, Commas or Semicolons.",
    "Click Shuffle List to randomise the order.",
    "Copy the Randomized Result, or shuffle again for a new order."
  ],
  "examples": [
    {
      "title": "Presentation order for a team (sample)",
      "input": "Alice\nBob\nCharlie\nDiana",
      "output": "Charlie\nAlice\nDiana\nBob",
      "explanation": "The list is shuffled with the Fisher-Yates algorithm, so every possible order is equally likely."
    },
    {
      "title": "A comma-separated list (sample)",
      "input": "red, green, blue, yellow · Separator: Commas",
      "output": "blue, red, yellow, green",
      "explanation": "The output uses the same separator as the input, so it can be pasted straight back into a spreadsheet or form."
    }
  ],
  "pitfalls": [
    {
      "problem": "Items with commas are split incorrectly",
      "fix": "If an item contains a comma (\"Smith, John\"), put one item per line and choose Newlines as the separator."
    },
    {
      "problem": "Blank lines become empty items",
      "fix": "Remove empty lines from the input first, or they will be shuffled into the result as blank entries."
    },
    {
      "problem": "Using the shuffle for a prize draw with money at stake",
      "fix": "The shuffle uses the browser's standard random generator, which is fine for everyday decisions. For regulated lotteries, use an audited drawing service."
    }
  ]
};
