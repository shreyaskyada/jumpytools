export const TOOL_METADATA = {
  title: 'Regex Tester',
  description:
    'Test and debug regular expressions with real-time matching, capture group extraction, and common pattern presets. 100% client-side.',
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
  'Privacy and Performance:',
  'The Jumpytools Regex Tester executes entirely inside your browser using the native JavaScript RegExp engine. No text, patterns, or test data are ever transmitted to a server. The tool also guards against catastrophic backtracking by capping match iterations, so even complex patterns against large inputs remain responsive.',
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
    question: 'Is my data sent to a server?',
    answer:
      'No. The Jumpytools Regex Tester runs 100% client-side using your browser\'s native JavaScript RegExp engine. Your patterns, test strings, and results never leave your device. There is no server-side processing, logging, or storage of any kind.',
  },
  {
    question: 'Can I use this tool to test regex for Python, Java, or other languages?',
    answer:
      'This tool uses the JavaScript regex engine, which is broadly compatible with most languages for common patterns. However, some advanced features differ between engines — for example, lookbehind support, possessive quantifiers, and Unicode property classes vary by language. For the vast majority of everyday patterns (character classes, quantifiers, anchors, groups), the results will be identical across JavaScript, Python, Java, Go, and .NET.',
  },
];
