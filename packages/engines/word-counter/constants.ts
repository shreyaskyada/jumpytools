export const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'of', 'is', 'are',
  'was', 'were', 'it', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'they', 'we', 'me',
  'him', 'her', 'them', 'us', 'my', 'your', 'his', 'their', 'our', 'be', 'been', 'have', 'has', 'had',
  'do', 'does', 'did', 'as', 'if', 'than', 'then', 'so', 'up', 'down', 'out', 'about', 'into', 'through',
  'over', 'after', 'before', 'no', 'not', 'only', 'other', 'some', 'such', 'too', 'very', 'can'
]);

export const SAMPLE_TEXT = `Jumpytools is an all-in-one developer and content analysis toolkit built for maximum speed and simplicity. It features multiple utilities that run entirely inside your browser, guaranteeing absolute data privacy.

When you analyze your documents here, your text is never uploaded to external servers. This makes it safe to count characters, inspect JSON payloads, generate UUID keys, or decode keys locally. Try typing your paragraphs here to analyze content readability!`;

export const TOOL_METADATA = {
  title: 'Word Counter',
  description: 'Analyze and count words, characters, sentences, paragraphs, reading and speaking time, and check word frequencies in real-time.',
  slug: 'word-counter',
  category: 'text-content',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Word Counter counts words, characters (with and without spaces), sentences, and paragraphs as you type, and estimates how long the text takes to read and to say out loud. It also shows the average word length, the average sentence length, and a keyword density list of the words you use most, with an option to ignore common stop words like "the" and "and".',
  'How things are counted:',
  'A word is any group of characters separated by spaces or line breaks, so "e-mail" and "don\'t" each count as one word, and a number like "2026" counts as a word too. Sentences are counted by splitting on full stops, question marks, and exclamation marks, which means abbreviations like "e.g." or "Dr." can add an extra sentence. Paragraphs are blocks of text separated by line breaks. Different tools use slightly different rules, so expect small differences between this counter, Microsoft Word, and Google Docs on the same text.',
  'Reading and speaking time:',
  'Reading time assumes 200 words per minute, a typical pace for adults reading online content with full comprehension. Speaking time assumes 130 words per minute, a comfortable pace for presentations, speeches, and video voice-overs. A five-minute talk is therefore roughly 650 words. Both are rounded up to the next whole minute.',
  'Common length limits:',
  'Many tasks have hard limits: a meta description is best kept under about 155–160 characters before Google truncates it, a post on X allows 280 characters, LinkedIn posts are cut off with "see more" after roughly 210 characters, and college application essays often have limits such as 650 words. Keeping the counter open while drafting avoids cutting text at the last minute.',
  'Using average sentence length:',
  'An average of 15–20 words per sentence is generally comfortable to read. If your average climbs above 25, the text will feel heavy; split long sentences at "and", "but", and "which". The keyword density list helps you spot words you repeat too often, which is a common habit when writing quickly.',
];

export const TOOL_FAQS = [
  {
    question: 'How does the tool count words?',
    answer: 'Any sequence of characters separated by whitespace is one word. Hyphenated words and contractions count as one word, and numbers count as words.',
  },
  {
    question: 'Why is my count different from Microsoft Word or Google Docs?',
    answer: 'Each program has slightly different rules for hyphens, numbers, URLs, and punctuation. Differences of one or two percent are normal, especially for text with many links or symbols.',
  },
  {
    question: 'How is reading time calculated?',
    answer: 'Word count divided by 200 words per minute, rounded up. Speaking time uses 130 words per minute, a typical pace for presentations.',
  },
  {
    question: 'How many words is a 5-minute speech?',
    answer: 'At about 130 words per minute, roughly 650 words. Slower, more deliberate speakers may manage 500–550.',
  },
  {
    question: 'Does the character count include spaces?',
    answer: 'Both are shown. Use the count with spaces for limits like meta descriptions and social posts, which count every character including spaces.',
  },
  {
    question: 'What are stop words?',
    answer: 'Very common words such as "the", "is", "and", and "of" that carry little meaning. Excluding them from the keyword list shows which meaningful words you use most.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Type or paste your text into the Input Text Workspace. All counts update as you type.",
    "Read the words, characters (with and without spaces), sentences and paragraphs in the stat cards.",
    "Check Reading Duration (200 words per minute) and Speaking Duration (130 words per minute) for articles and speeches.",
    "Use the Word Density Keyword Analyzer, with Hide Stop Words on, to see which meaningful words you repeat most."
  ],
  "examples": [
    {
      "title": "Contractions and hyphenated words",
      "input": "It's a well-known fact. Writing is hard!\n\nEditing is harder.",
      "output": "10 words · 60 characters · 50 without spaces · 3 sentences · 2 paragraphs",
      "explanation": "\"It's\" and \"well-known\" each count as one word, as they would in a word processor. The blank line starts a new paragraph."
    },
    {
      "title": "Reading time for a 1,000-word article",
      "input": "An article of 1,000 words",
      "output": "Reading Duration: 5 min · Speaking Duration: 8 min",
      "explanation": "1,000 ÷ 200 = 5 minutes to read silently; 1,000 ÷ 130 ≈ 7.7, rounded up to 8 minutes to read aloud."
    }
  ],
  "pitfalls": [
    {
      "problem": "The count differs from Microsoft Word or Google Docs",
      "fix": "Tools treat dashes, numbers, URLs and symbols slightly differently. Differences of a word or two per page are normal; follow the tool your editor or publisher specifies."
    },
    {
      "problem": "A character limit is exceeded on social media despite a lower count",
      "fix": "Platforms such as X count some characters (emoji and many non-Latin scripts) as two, and shorten links to a fixed length. Check the platform's own counter for the final post."
    },
    {
      "problem": "The top keywords are \"the\", \"and\" and \"is\"",
      "fix": "Turn on Hide Stop Words to exclude common function words so the density table shows the terms that describe your topic."
    }
  ]
};
