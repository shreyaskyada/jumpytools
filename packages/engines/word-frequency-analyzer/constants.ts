export const STOP_WORDS = new Set([
  'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'with', 'by', 'of', 'is', 'are',
  'was', 'were', 'it', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'they', 'we', 'me',
  'him', 'her', 'them', 'us', 'my', 'your', 'his', 'their', 'our', 'be', 'been', 'have', 'has', 'had',
  'do', 'does', 'did', 'as', 'if', 'than', 'then', 'so', 'up', 'down', 'out', 'about', 'into', 'through',
  'over', 'after', 'before', 'no', 'not', 'only', 'other', 'some', 'such', 'too', 'very', 'can'
]);

export const SAMPLE_TEXT = `The quick brown fox jumps over the lazy dog. The lazy dog was sleeping under the quick brown fox. This is a simple sample text for the Word Frequency Analyzer utility. Make sure to try out keyword density and duplicate word counting!`;

export const TOOL_METADATA = {
  title: 'Word Frequency Analyzer',
  description: 'Analyze text for keyword density, word frequencies, and find duplicate words instantly.',
  slug: 'word-frequency-analyzer',
  category: 'text-content',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Word Frequency Analyzer counts how many times each word appears in a piece of text and ranks the words from most to least frequent. For each word it shows the count and its density, the share of all words it represents. A summary shows the total number of words, how many are unique, how many are repeated, and the top keyword. Turning on stop-word filtering removes very common words such as "the", "and", and "is" so the meaningful terms rise to the top.',
  'How the analysis works:',
  'The text is converted to lowercase so "Apple" and "apple" are counted together. Punctuation is replaced with spaces, the text is split into words, and each word is tallied. Density is calculated as the word\'s count divided by the total word count, multiplied by 100. Apostrophes and hyphens inside a word are kept, so "long-term" and "don\'t" are each counted as one word, and words in any language (including accented letters) are supported.',
  'Using it for writing:',
  'Everyone has filler words they overuse without noticing, such as "really", "just", "very", or "actually". Pasting a draft into the analyzer makes those habits obvious. It is also useful for checking that an essay keeps returning to its main theme, and for spotting repetitive phrasing in cover letters and product descriptions.',
  'Using it for SEO:',
  'For web pages, the tool shows whether the topic of the page is clear from the words used. If you have written a page about "sourdough starter" and those words barely appear, readers and search engines may not understand the focus. The opposite problem matters too: repeating a keyword unnaturally (keyword stuffing) makes text awkward to read and is treated as spam by Google. There is no ideal keyword density percentage; aim for natural writing where the main topic appears where it makes sense, along with related terms.',
  'Research and study:',
  'Students and researchers use frequency counts to compare speeches, analyze survey comments, or find recurring themes in interview transcripts. For comparing two versions of the same document, use the Text Diff tool alongside this one.',
];

export const TOOL_FAQS = [
  {
    question: 'What is keyword density?',
    answer: 'The number of times a word appears divided by the total number of words, expressed as a percentage. If "coffee" appears 10 times in a 500-word article, its density is 2%.',
  },
  {
    question: 'What is a good keyword density for SEO?',
    answer: 'There is no magic number, and Google does not use a target density. Write naturally for readers. If a keyword\'s density looks unusually high compared with other words, the text probably reads as repetitive and should be revised.',
  },
  {
    question: 'Why are "the" and "and" at the top of my list?',
    answer: 'They are the most common words in English. Turn on the stop-word filter to hide them and see the meaningful words.',
  },
  {
    question: 'Is the analysis case-sensitive?',
    answer: 'No. All words are converted to lowercase first, so "Python" and "python" are counted as the same word.',
  },
  {
    question: 'How are hyphenated words and contractions counted?',
    answer: 'They are counted as single words. "Well-known" is one word, and contractions such as "don\'t" or "it\'s" stay whole instead of being split into fragments like "don" and "t". Possessives are kept too, so "banana\'s" is counted separately from "banana".',
  },
  {
    question: 'What does "unique words" mean?',
    answer: 'The number of different words used. Comparing unique words with total words gives a rough idea of vocabulary variety: a higher ratio means less repetition.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Paste your text into the Input Text Workspace, or click Load Sample.",
    "Turn Filter Stop Words on to ignore common words such as \"the\", \"and\" and \"is\".",
    "Read Total Words, Unique Words and the Top Keyword, then scan the table of counts and density percentages.",
    "Use the Duplicate Words count to find words you repeat too often, and Copy to export the table."
  ],
  "examples": [
    {
      "title": "Stop words filtered",
      "input": "The cat sat on the mat. The cat was happy.",
      "output": "Top keyword: cat · cat 2 (20%) · happy 1 (10%) · mat 1 (10%) · sat 1 (10%)",
      "explanation": "Density is calculated against all 10 words, so \"cat\" appearing twice is 20%."
    },
    {
      "title": "Same text, stop words included",
      "input": "The cat sat on the mat. The cat was happy.",
      "output": "Top keyword: the · the 3 (30%) · cat 2 (20%) · 7 unique words",
      "explanation": "Without the filter, function words dominate. Keep the filter on for keyword analysis."
    }
  ],
  "pitfalls": [
    {
      "problem": "Aiming for a specific keyword density for SEO",
      "fix": "Search engines do not reward a target percentage, and repeating a keyword unnaturally can hurt. Use the table to spot overuse and write naturally for readers."
    },
    {
      "problem": "Related forms are counted separately",
      "fix": "\"Run\", \"runs\" and \"running\" are counted as different words. Add their counts together when judging how often you use a concept."
    },
    {
      "problem": "Numbers or code fragments appear in the list",
      "fix": "Remove code samples, URLs and tables before analysing prose, or the counts will be skewed."
    }
  ]
};
