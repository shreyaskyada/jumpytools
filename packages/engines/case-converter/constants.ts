export const SAMPLE_TEXT = `hello world! THIS IS A TEST OF THE CASE CONVERTER UTILITY.
it can automatically convert sentence casing, remove <b>HTML tags</b>, clean up extra    spaces,
and also filter out duplicate lines if needed.

hello world!
this is another line.`;

export const TOOL_METADATA = {
  title: 'Case Converter',
  description: 'Instantly convert text cases between UPPERCASE, lowercase, Title Case, Sentence case, camelCase, snake_case, PascalCase, and execute document cleanups.',
  slug: 'case-converter',
  category: 'developer-tools',
  fullWidth: true,
};

export const TOOL_ABOUT = [
  'The Case Converter changes the capitalization of text in one click and includes a few clean-up tools that save time when tidying copied content. Paste text, then choose UPPERCASE, lowercase, Title Case, Sentence case, camelCase, PascalCase, snake_case, kebab-case, aLtErNaTiNg case, or iNVERSE case. The clean-up actions collapse repeated spaces, remove empty lines, remove duplicate lines, and strip HTML tags from text copied out of a web page or email.',
  'Which case to use where:',
  'Sentence case (only the first word and proper nouns capitalized) is the most readable choice for body text, buttons, and most modern interface labels. Title Case is traditional for headlines, book titles, and navigation in some style guides. UPPERCASE is best kept for short labels and acronyms, because long passages in capitals are harder to read and come across as shouting in emails and chat.',
  'Programming naming conventions:',
  'Code identifiers cannot contain spaces, so each language community has a convention for joining words. camelCase (userFirstName) is standard for variables and functions in JavaScript, TypeScript, and Java. PascalCase (UserProfile) is used for classes, React components, and C# methods. snake_case (user_first_name) is the norm in Python, Ruby, and SQL column names, and SCREAMING_SNAKE_CASE (convert to snake_case, then UPPERCASE) is used for constants and environment variables. kebab-case (user-first-name) is used in URLs, CSS class names, and file names because it is easy to read and safe in web addresses.',
  'A note on Title Case:',
  'This tool capitalizes the first letter of every word, which is the simplest form of title case. Formal style guides such as AP, Chicago, and APA keep short words like "a", "of", "the", and "in" lowercase unless they start the title. After converting, quickly scan a headline and lowercase those small words if your publication follows one of those guides.',
  'Cleaning up pasted text:',
  'Text copied from PDFs often contains double spaces and broken line breaks, and text copied from web pages may include HTML tags. Use collapse spaces, remove empty lines, and strip HTML before converting case. Remove duplicate lines is handy for de-duplicating email lists, keyword lists, and log lines.',
];

export const TOOL_FAQS = [
  {
    question: 'What is the difference between Title Case and Sentence case?',
    answer: 'Title Case capitalizes the first letter of each word ("How To Bake Bread"). Sentence case capitalizes only the first word and proper nouns ("How to bake bread"), like a normal sentence.',
  },
  {
    question: 'When should I use camelCase, snake_case, or kebab-case?',
    answer: 'Use camelCase for JavaScript and Java variables, PascalCase for classes and React components, snake_case for Python variables and database columns, and kebab-case for URLs, CSS classes, and file names. Follow whatever convention your codebase already uses.',
  },
  {
    question: 'Does Title Case follow AP or Chicago style?',
    answer: 'No. It capitalizes every word. AP and Chicago keep short articles, conjunctions, and prepositions lowercase in the middle of a title, so adjust words like "of", "and", and "the" manually if you follow those guides.',
  },
  {
    question: 'How do I make SCREAMING_SNAKE_CASE for constants?',
    answer: 'Convert the text to snake_case first, then apply UPPERCASE. For example, "max retry count" becomes "max_retry_count" and then "MAX_RETRY_COUNT".',
  },
  {
    question: 'Can I remove duplicate lines from a list?',
    answer: 'Yes. The remove duplicate lines action keeps the first occurrence of each line and deletes later repeats, which is useful for cleaning email lists, keyword lists, and logs.',
  },
  {
    question: 'Will stripping HTML keep the text inside tags?',
    answer: 'Yes. Only the tags themselves, such as <p> and <strong>, are removed; the text between them stays. Check the result for leftover entities like &amp;nbsp; if the source was complex HTML.',
  },
];
