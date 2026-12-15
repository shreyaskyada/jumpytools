export const LOREM_WORDS = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit', 'sed', 'do',
  'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore', 'magna', 'aliqua', 'enim',
  'ad', 'minim', 'veniam', 'quis', 'nostrud', 'exercitation', 'ullamco', 'laboris', 'nisi', 'ut',
  'aliquip', 'ex', 'ea', 'commodo', 'consequat', 'duis', 'aute', 'irure', 'dolor', 'in',
  'reprehenderit', 'in', 'voluptate', 'velit', 'esse', 'cillum', 'dolore', 'eu', 'fugiat', 'nulla',
  'pariatur', 'excepteur', 'sint', 'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'in', 'culpa',
  'qui', 'officia', 'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];

export const TOOL_METADATA = {
  title: 'Lorem Ipsum Generator',
  description: 'Generate placeholder text for your designs and documents instantly. Customize by paragraphs, sentences, or words. 100% client-side.',
  slug: 'lorem-ipsum-generator',
  category: 'text-content',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'Lorem ipsum is placeholder text used by designers, developers, and publishers to fill a layout before the real content exists. This generator produces as many paragraphs, sentences, or words as you need, optionally starting with the traditional "Lorem ipsum dolor sit amet…" opening, and lets you copy the result in one click.',
  'Where lorem ipsum comes from:',
  'The text is a scrambled version of a passage from Cicero\'s "De finibus bonorum et malorum" ("On the Ends of Good and Evil"), written in 45 BC. The word "lorem" itself comes from "dolorem" with the first syllable cut off. Printers adopted the scrambled passage as filler type, and it moved into desktop publishing in the 1980s when page-layout software began shipping it as sample text. Today it is the default placeholder in most design tools.',
  'Why designers use placeholder text:',
  'Real-looking but meaningless text lets people judge a layout (line length, spacing, font size, and how much content fits) without being distracted by what the words say. It also helps catch layout bugs early: a card that looks fine with a three-word title might break with a forty-word one, so generate both short and long samples when testing.',
  'When not to use it:',
  'Lorem ipsum can hide real problems. Actual headlines, product names, and translations are often much longer or shorter than the placeholder, and German or Finnish text can be 30% longer than English. Before launch, replace placeholder text with realistic content, and never ship a page with lorem ipsum still on it; search engines treat such pages as unfinished, and visitors notice. If you test right-to-left languages or non-Latin scripts, use sample text in those scripts rather than lorem ipsum.',
  'Choose words for buttons and labels, sentences for card descriptions and tooltips, and paragraphs for article bodies and long-form layouts.',
];

export const TOOL_FAQS = [
  {
    question: 'What does lorem ipsum mean?',
    answer: 'It does not mean anything as written. It is a scrambled extract of Cicero\'s "De finibus bonorum et malorum" from 45 BC, altered so it reads like Latin without being meaningful.',
  },
  {
    question: 'Why not just use real text?',
    answer: 'Early in a design, real text distracts reviewers into editing content instead of judging layout. Placeholder text keeps the focus on typography and structure. Switch to real content as soon as it is available.',
  },
  {
    question: 'Should every block start with "Lorem ipsum dolor sit amet"?',
    answer: 'Only the first block traditionally does. The "start with Lorem ipsum" option controls this. Turn it off if you want every block to look different.',
  },
  {
    question: 'How many words are in a typical paragraph?',
    answer: 'The generator builds each paragraph from four to seven sentences, giving paragraphs of roughly 40–100 words, similar to normal web copy.',
  },
  {
    question: 'Is it bad for SEO to publish lorem ipsum?',
    answer: 'Yes. Pages with placeholder text look unfinished to both visitors and search engines and provide no useful information. Always replace it before publishing.',
  },
  {
    question: 'How do I generate a specific number of words for a field limit?',
    answer: 'Choose "words" and enter the count, for example 160 to test a meta description, or 280 characters\' worth to test a social post layout.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Choose the Format: paragraphs, sentences or words.",
    "Set the Count (up to 20 paragraphs, 50 sentences or 500 words).",
    "Leave Start with \"Lorem ipsum...\" on for the traditional opening, or turn it off for varied text.",
    "Click Regenerate Text for a new variation, then copy the result into your design."
  ],
  "examples": [
    {
      "title": "Three placeholder paragraphs for a blog template",
      "input": "Format: paragraphs · Count: 3 · Start with \"Lorem ipsum...\" on",
      "output": "Three paragraphs of Latin-style filler, the first beginning \"Lorem ipsum dolor sit amet,\"",
      "explanation": "Paragraphs show how body text wraps, how spacing between paragraphs looks and where the layout breaks."
    },
    {
      "title": "A product-card title (sample)",
      "input": "Format: words · Count: 5 · Start with \"Lorem ipsum...\" off",
      "output": "tempor magna aliqua veniam nostrud",
      "explanation": "A few words are enough to test a heading or button. Try several counts to see how short and long titles behave."
    }
  ],
  "pitfalls": [
    {
      "problem": "The layout broke when real content arrived",
      "fix": "Real headlines, names and translations are often much longer than lorem ipsum (German text can be 30% longer than English). Test with realistic and extra-long content before launch."
    },
    {
      "problem": "A page went live with lorem ipsum on it",
      "fix": "Search for \"lorem\" across your site before publishing. Search engines and visitors treat placeholder pages as unfinished."
    },
    {
      "problem": "Testing right-to-left or non-Latin layouts",
      "fix": "Lorem ipsum only tests Latin script. Use sample text in Arabic, Hebrew, Chinese or the languages you will actually support."
    }
  ]
};
