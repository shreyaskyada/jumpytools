export const SAMPLE_TEXT = `The quick brown fox jumps over the lazy dog.
This is another line of text!`;

export const TOOL_METADATA = {
  title: 'Text Reverser',
  description: 'Reverse text in multiple ways: flip upside down, reverse words, sentences, or individual characters.',
  slug: 'text-reverser',
  category: 'text-content',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Text Reverser flips text in four different ways. Reverse characters turns "stressed" into "desserts". Reverse words keeps each word intact but reverses their order, so "the quick brown fox" becomes "fox brown quick the". Reverse sentences keeps each sentence readable but reverses their order, which is handy for reading a paragraph from the end. Upside-down text replaces each letter with a Unicode look-alike that appears rotated 180°, producing text like "ʇxǝʇ uʍop-ǝpᴉsdn" that can be pasted into social media bios and chat messages.',
  'Where reversed text is useful:',
  'Writers and puzzle makers use reversed text to create simple riddles, mirror-writing exercises, and scavenger hunt clues. Teachers use word and sentence reversal to build reading activities where students reorder text. Developers use it to quickly check palindromes and to test how an interface handles right-to-left-looking strings. Reversing sentence order is also a proofreading trick: reading a document backwards, sentence by sentence, stops your brain from skimming and helps you catch typos.',
  'Palindromes:',
  'A palindrome reads the same in both directions, like "level", "racecar", or "Was it a car or a cat I saw" (ignoring spaces, case, and punctuation). To check a phrase, reverse its characters and compare. Remember that spaces and capital letters count when comparing exactly, so you may need to remove them first.',
  'How upside-down text works:',
  'There is no "upside-down" font. Instead, each character is swapped for a different Unicode character that happens to look like it is rotated, such as ɐ for a, ǝ for e, and ʇ for t, and the order is reversed so it reads correctly when the screen is turned around. Because these are real characters, they can be pasted anywhere that accepts Unicode text. Some letters have no perfect look-alike, and screen readers will read the substitute characters literally, so avoid upside-down text for important information.',
  'Character reversal handles emoji and other multi-byte characters correctly, so a 😀 stays a 😀 instead of turning into broken symbols.',
];

export const TOOL_FAQS = [
  {
    question: 'What is the difference between reversing characters and reversing words?',
    answer: 'Reversing characters flips every letter, so "hello world" becomes "dlrow olleh". Reversing words keeps each word readable and only changes their order: "world hello".',
  },
  {
    question: 'How does upside-down text work?',
    answer: 'Each letter is replaced by a Unicode character that looks like it has been rotated 180°, and the text order is reversed. It is real text, not an image, so you can copy and paste it into most apps.',
  },
  {
    question: 'Can I use upside-down text on Instagram, X, or WhatsApp?',
    answer: 'Yes, most apps display these Unicode characters. A few fonts lack some symbols and may show empty boxes for them.',
  },
  {
    question: 'How do I check if a word is a palindrome?',
    answer: 'Reverse its characters and compare with the original. For phrases, remove spaces and punctuation and use lowercase first, because "Racecar" reversed is "racecaR".',
  },
  {
    question: 'Does reversing break emoji?',
    answer: 'No. Characters are reversed by Unicode code point, so emoji and accented characters stay intact. Some combined emoji, like family or flag sequences, are built from several code points and may split apart.',
  },
  {
    question: 'Is upside-down text accessible?',
    answer: 'Not really. Screen readers read the substitute characters literally, which can sound like nonsense. Use it for fun, not for important information.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Type or paste text into Original Text, or click Load Sample.",
    "Choose a mode: By Chars, By Words, By Sentences or Upside Down.",
    "The Reversed Result updates instantly.",
    "Click Copy to use the result in a message, puzzle or test case."
  ],
  "examples": [
    {
      "title": "Reverse characters",
      "input": "Hello, World!",
      "output": "!dlroW ,olleH",
      "explanation": "Every character, including punctuation and spaces, appears in reverse order."
    },
    {
      "title": "Reverse words and sentences",
      "input": "By Words: The quick brown fox\nBy Sentences: First one. Second one. Third one.",
      "output": "fox brown quick The\nThird one. Second one. First one.",
      "explanation": "The words or sentences change places, but each one is still spelled forwards."
    },
    {
      "title": "Upside-down text",
      "input": "Hello World",
      "output": "plɹoM ollǝH",
      "explanation": "Letters are replaced with similar-looking Unicode characters and the order is reversed, so the text reads correctly when the screen is turned upside down."
    }
  ],
  "pitfalls": [
    {
      "problem": "Emoji with skin tones break when reversed",
      "fix": "This tool reverses user-perceived characters, so 👋🏽 stays intact. Simpler tools that reverse code units split such emoji into separate symbols."
    },
    {
      "problem": "Upside-down text is not read by screen readers",
      "fix": "The flipped characters are different Unicode symbols, so assistive technology reads them oddly. Do not use upside-down text for important information."
    },
    {
      "problem": "Some letters do not flip",
      "fix": "Not every character has an upside-down equivalent in Unicode, so some appear unchanged. This is a limitation of the character set, not of the text."
    }
  ]
};
