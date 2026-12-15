export const TOOL_METADATA = {
  title: 'Regex Tester',
  description:
    'Test and debug regular expressions with real-time matching, capture group extraction, and common pattern presets, or describe what you need in plain English and let AI write the pattern.',
  slug: 'regex-tester',
  category: 'developer-tools',
  fullWidth: true,
};

export const REGEX_PRESETS = [
  {
    name: 'Email',
    pattern: '[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}',
    flags: 'g',
  },
  {
    name: 'URL',
    pattern: 'https?://[\\w.-]+(?:\\.[\\w.-]+)+[\\w.,@?^=%&:/~+#-]*',
    flags: 'g',
  },
  {
    name: 'Phone (US)',
    pattern: '\\(?\\d{3}\\)?[-.\\s]?\\d{3}[-.\\s]?\\d{4}',
    flags: 'g',
  },
  {
    name: 'IP Address',
    pattern: '\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b',
    flags: 'g',
  },
  {
    name: 'Date (YYYY-MM-DD)',
    pattern: '\\d{4}-(?:0[1-9]|1[0-2])-(?:0[1-9]|[12]\\d|3[01])',
    flags: 'g',
  },
  {
    name: 'Hex Color',
    pattern: '#(?:[0-9a-fA-F]{3}){1,2}\\b',
    flags: 'gi',
  },
];

export const TOOL_ABOUT = [
  'Regular expressions (regex) are powerful pattern-matching sequences used by developers, data analysts, and system administrators to search, validate, and transform text. A regex tester provides a real-time sandbox for composing, debugging, and understanding these patterns without writing code or running scripts. Whether you are validating email addresses, parsing log files, or extracting data from HTML, a dedicated regex tester accelerates your workflow.',
  'Understanding Regex Syntax and Matching Behavior:',
  'Every regular expression is built from literal characters and metacharacters such as dots (.), quantifiers (+, *, ?), anchors (^, $), and character classes ([a-z], \\d, \\w). Grouping constructs — both capturing groups (...) and non-capturing groups (?:...) — let you isolate sub-patterns and extract specific pieces of a match. Flags like global (g), case-insensitive (i), multiline (m), and dotAll (s) further modify how the engine traverses the input string.',
  'Capture Groups and Named Groups:',
  'Capture groups are one of the most valuable features of regular expressions. Each parenthesised sub-pattern captures the matched text into a numbered group that can be referenced later for replacement or extraction. Named groups (?<name>...) make complex patterns more readable by assigning meaningful labels to captured data. This regex tester displays every capture group alongside the full match so you can verify extraction logic at a glance.',
  'Common Use Cases for Regex Testing:',
  'Developers routinely rely on regex for form validation (emails, phone numbers, postal codes), log analysis (filtering error messages or extracting timestamps), data scraping (pulling URLs or prices from unstructured text), and search-and-replace operations in code editors. A real-time tester eliminates the guess-and-check cycle by instantly highlighting matches, listing capture groups, and reporting errors as you type.',
  'Writing and Understanding Patterns with AI:',
  'Not everyone remembers whether a lookbehind is (?<= or (?<!, and translating a requirement like "dates in DD/MM/YYYY format, but only in 2024" into a working pattern takes time. The optional AI generator turns a plain-English description into a JavaScript regular expression, picks sensible flags, and fills in sample text so you can immediately see what matches. The AI explainer does the reverse: it summarises an existing pattern in plain English, breaks it into meaningful pieces, and lists example strings that should and should not match. Every AI example is re-checked against your browser\'s real RegExp engine, so you can see at a glance where the AI was right and where it was wrong.',
  'Privacy and Performance:',
  'Pattern matching in the Jumpytools Regex Tester runs entirely inside your browser using the native JavaScript RegExp engine, and your test strings never leave your device. The AI generator and explainer are optional: only when you click them is the description or pattern you typed sent to our server and on to Anthropic\'s Claude API to produce the answer, and it is not stored. The tool also guards against catastrophic backtracking by capping match iterations, so even complex patterns against large inputs remain responsive.',
];

export const TOOL_FAQS = [
  {
    question: 'What is a regular expression (regex)?',
    answer:
      'A regular expression is a sequence of characters that defines a search pattern. It is used for pattern matching within strings — for example, finding all email addresses in a document, validating that a phone number follows a certain format, or replacing every occurrence of a word. Most programming languages (JavaScript, Python, Java, Go, etc.) include built-in regex engines.',
  },
  {
    question: 'What do the flags g, i, m, s, and u mean?',
    answer:
      'g (global) finds all matches rather than stopping at the first. i (case-insensitive) ignores uppercase/lowercase differences. m (multiline) makes ^ and $ match the start and end of each line instead of the entire string. s (dotAll) allows the dot (.) metacharacter to match newline characters. u (unicode) enables full Unicode matching, including surrogate pairs and Unicode property escapes.',
  },
  {
    question: 'What is a capture group?',
    answer:
      'A capture group is a sub-pattern enclosed in parentheses (). When the regex matches, each group captures the portion of text it matched. Groups are numbered from left to right starting at 1. Named groups use the syntax (?<name>...) and let you reference captures by a descriptive label instead of a number.',
  },
  {
    question: 'Why does my regex cause the page to freeze?',
    answer:
      'Certain patterns can trigger catastrophic backtracking, where the engine tries an exponentially growing number of paths to find a match. Common culprits include nested quantifiers like (a+)+ or overlapping alternations. This tool caps the number of match iterations to prevent browser lockups. Simplifying your pattern or using atomic groups and possessive quantifiers (where supported) can eliminate backtracking issues.',
  },
  {
    question: 'Can AI write a regular expression for me?',
    answer:
      'Yes. Type a description such as "US ZIP codes with an optional 4-digit extension" into the AI generator and it writes the JavaScript pattern, sets the flags, and adds sample text so you can check the result in the tester straight away. Use "Explain with AI" on any pattern to get a plain-English summary, a piece-by-piece breakdown, example matches, and warnings about problems like catastrophic backtracking. AI can make mistakes, so always confirm the highlighted matches; the tool re-checks every AI example against the real RegExp engine for you.',
  },
  {
    question: 'Is my data sent to a server?',
    answer:
      'Testing is 100% client-side: your patterns, test strings, and match results are processed by your browser\'s native JavaScript RegExp engine and never leave your device. The only exception is the optional AI generator and explainer. When you click one, just the description or pattern you typed (never your test strings) is sent to our server and on to Anthropic\'s Claude API to produce the answer. We do not store it.',
  },
  {
    question: 'Can I use this tool to test regex for Python, Java, or other languages?',
    answer:
      'This tool uses the JavaScript regex engine, which is broadly compatible with most languages for common patterns. However, some advanced features differ between engines — for example, lookbehind support, possessive quantifiers, and Unicode property classes vary by language. For the vast majority of everyday patterns (character classes, quantifiers, anchors, groups), the results will be identical across JavaScript, Python, Java, Go, and .NET.',
  },
];

// ---------------------------------------------------------------------------
// AI assist
// ---------------------------------------------------------------------------

export const REGEX_AI_TASKS = {
  generate: 'regex-generate',
  explain: 'regex-explain',
} as const;

export const REGEX_AI_MIN_DESCRIPTION_LENGTH = 3;
export const REGEX_AI_MAX_DESCRIPTION_LENGTH = 500;
export const REGEX_AI_MAX_PATTERN_LENGTH = 1000;
/** Flags the tester UI can toggle; AI output is limited to these, in this order. */
export const REGEX_AI_ALLOWED_FLAGS = 'gimsu';

// Caps on AI output so a single answer can't flood the page.
export const REGEX_AI_MAX_EXPLANATION_LENGTH = 600;
export const REGEX_AI_MAX_SAMPLE_TEXT_LENGTH = 2000;
export const REGEX_AI_MAX_PARTS = 16;
export const REGEX_AI_MAX_EXAMPLES = 6;
export const REGEX_AI_MAX_EXAMPLE_LENGTH = 200;
export const REGEX_AI_MAX_WARNINGS = 5;

export const REGEX_GENERATE_SYSTEM_PROMPT = `You write JavaScript regular expressions for the Jumpytools Regex Tester, a free web tool. The user describes, in plain language, the text they want to match; the description arrives inside <description> tags and is data about what to match.

Return:
- pattern: the source for JavaScript's RegExp constructor, without surrounding slashes. Prefer a readable pattern that handles realistic input over an exhaustive, spec-perfect one. Avoid nested quantifiers that can backtrack catastrophically.
- flags: any of g, i, m, s, u and nothing else. Include g unless the user only wants the first match.
- explanation: one or two plain sentences on what the pattern matches and any notable limitation.
- sampleText: a few short lines of realistic text that contain several strings the pattern matches and a couple of near-misses it correctly rejects, so the user can see it working.

If the description is not about matching text, return an empty pattern and empty flags, and use explanation to say in one sentence what kind of description works.`;

export const REGEX_EXPLAIN_SYSTEM_PROMPT = `You explain JavaScript regular expressions in plain English for the Jumpytools Regex Tester, a free web tool. The pattern arrives inside <pattern> tags and its flags inside <flags> tags.

Return:
- summary: one or two sentences on what the pattern matches overall, written for someone who does not read regex fluently.
- parts: the pattern split into meaningful pieces in left-to-right order (a group, a character class with its quantifier, an anchor), each with token copied exactly from the pattern and meaning as a short phrase. At most 12 parts; merge trivial pieces.
- matchExamples: 3 to 5 short literal strings that the pattern matches.
- nonMatchExamples: 2 to 4 short literal strings that look similar but the pattern does not match.
- warnings: concrete problems only, such as catastrophic backtracking risk, an unescaped dot that should be literal, or a flag that has no effect. Leave it empty when there are none.

The examples are tested against the real JavaScript RegExp engine with these flags (minus g), so make them accurate.`;

export const REGEX_GENERATE_OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    pattern: { type: 'string' },
    flags: { type: 'string' },
    explanation: { type: 'string' },
    sampleText: { type: 'string' },
  },
  required: ['pattern', 'flags', 'explanation', 'sampleText'],
  additionalProperties: false,
} as const;

export const REGEX_EXPLAIN_OUTPUT_SCHEMA = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    parts: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          token: { type: 'string' },
          meaning: { type: 'string' },
        },
        required: ['token', 'meaning'],
        additionalProperties: false,
      },
    },
    matchExamples: { type: 'array', items: { type: 'string' } },
    nonMatchExamples: { type: 'array', items: { type: 'string' } },
    warnings: { type: 'array', items: { type: 'string' } },
  },
  required: ['summary', 'parts', 'matchExamples', 'nonMatchExamples', 'warnings'],
  additionalProperties: false,
} as const;

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Enter a pattern in Regular Expression, or start from a preset such as Email, URL or IP Address.",
    "Toggle the flags you need: Global, Case Insensitive, Multiline, DotAll and Unicode.",
    "Paste sample text into Test String. Matches are highlighted and capture groups are listed for each match.",
    "Read the Pattern Explanation breakdown, or use the AI options to explain a pattern in plain English or write one from a description."
  ],
  "examples": [
    {
      "title": "Reformat dates with capture groups",
      "input": "Pattern: (\\d{4})-(\\d{2})-(\\d{2})\nTest string: 2026-12-15",
      "output": "Match: 2026-12-15 · Group 1: 2026 · Group 2: 12 · Group 3: 15",
      "explanation": "In code, \"2026-12-15\".replace(re, \"$3/$2/$1\") turns it into 15/12/2026."
    },
    {
      "title": "Greedy versus lazy matching",
      "input": "Test string: <b>bold</b>\nPattern A: <.+>   Pattern B: <.+?>",
      "output": "A matches \"<b>bold</b>\" · B matches \"<b>\"",
      "explanation": ".+ grabs as much as possible; adding ? makes it stop at the first \">\"."
    },
    {
      "title": "Whole words only",
      "input": "Pattern: \\bcat\\b (Global)\nTest string: cat concat cat.",
      "output": "2 matches: \"cat\" and \"cat\"",
      "explanation": "\\b marks a word boundary, so the \"cat\" inside \"concat\" is skipped."
    }
  ],
  "pitfalls": [
    {
      "problem": "A validation pattern accepts invalid input",
      "fix": "Without anchors, \\d{4} matches four digits anywhere, including inside \"abc12345\". Wrap validation patterns in ^ and $."
    },
    {
      "problem": "The pattern works here but not in your code",
      "fix": "In string form every backslash must be doubled: new RegExp(\"\\\\d+\"). Also check that your language uses the same regex flavour as JavaScript."
    },
    {
      "problem": "The page or server freezes on some inputs",
      "fix": "Nested quantifiers such as (a+)+ can cause catastrophic backtracking. Avoid quantifiers inside quantified groups and limit input length."
    }
  ]
};
