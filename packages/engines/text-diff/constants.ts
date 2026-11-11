export const TOOL_METADATA = {
  title: 'Text Diff',
  description: 'Find differences between two texts instantly. Compare plain text or code to see exactly what changed with visual highlighting. 100% client-side.',
  slug: 'text-diff',
  category: 'developer-tools',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'Text Diff compares two versions of a text and highlights exactly what changed: additions in green and deletions in red. Paste the original on one side and the modified version on the other, then choose whether to compare by characters, words, or lines. It is useful for reviewing edits to a contract or essay, checking what changed between two config files, comparing API responses, or finding the one line that differs between two copies of a script.',
  'Choosing the right mode:',
  'Line mode is best for code, configuration files, CSV data, and logs, where each line is a meaningful unit; it shows which lines were added or removed, just like a Git diff. Word mode is best for prose, such as articles, contracts, and emails, because it highlights changed words inside a sentence without marking the whole line. Character mode shows the smallest possible differences and is ideal for spotting typos, changed digits in IDs, or an extra space that breaks a password or API key.',
  'How the comparison works:',
  'The tool uses the widely used open-source jsdiff library, which implements Eugene Myers\' diff algorithm, the same family of algorithm behind Git and most code review tools. It finds the smallest set of insertions and deletions that turns the original text into the modified one. A change is shown as a deletion followed by an insertion rather than as an "edit", which is why a replaced word appears as red then green.',
  'Tips for cleaner comparisons:',
  'Differences in whitespace and line endings can make two files look completely different in line mode. If you compare text from different systems (Windows uses CRLF line endings, macOS and Linux use LF), or if one version was re-indented, switch to word mode to focus on the real content changes. For JSON, format both documents first with the JSON Formatter so that keys and indentation line up, then compare them line by line.',
  'Confidential documents and source code are compared locally in your browser; nothing you paste is uploaded.',
];

export const TOOL_FAQS = [
  {
    question: 'Which comparison mode should I use?',
    answer: 'Lines for code, configs, and data files; words for documents and prose; characters for spotting tiny differences like typos or changed digits.',
  },
  {
    question: 'What algorithm does the tool use?',
    answer: 'It uses jsdiff, an open-source implementation of the Myers diff algorithm, which is the same approach used by Git to calculate the minimal set of changes between two texts.',
  },
  {
    question: 'Why does the whole file show as changed?',
    answer: 'Usually because of whitespace or line ending differences (CRLF vs LF), or because one file was re-indented. Try word mode, or normalize the formatting of both texts first.',
  },
  {
    question: 'How do I compare two JSON files?',
    answer: 'Format both with the JSON Formatter using the same indentation, then paste them here and use line mode. Formatting first makes structural differences line up clearly.',
  },
  {
    question: 'Can I compare large files?',
    answer: 'Yes, within the limits of your device\'s memory. Character mode on very long texts is the slowest because it compares every character; line mode is the fastest.',
  },
  {
    question: 'Is my text uploaded anywhere?',
    answer: 'No. The comparison runs entirely in your browser, so you can safely compare private documents and proprietary code.',
  },
];
