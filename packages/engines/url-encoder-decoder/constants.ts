export const TOOL_METADATA = {
  title: 'URL Encoder / Decoder',
  description: 'Encode or decode strings to make them URL-safe. Instantly translates special characters, spaces, and emojis according to RFC 3986.',
  slug: 'url-encoder-decoder',
  category: 'developer-tools',
  fullWidth: false,
};

export const TOOL_ABOUT = [
  'URLs can only contain a limited set of characters: letters, digits, and a few symbols such as -, _, ., and ~. Everything else, including spaces, accented letters, emoji, and characters that have special meaning in a URL like &, =, ?, and #, must be percent-encoded before it is placed inside a URL. This tool encodes text into that safe form and decodes percent-encoded strings back into readable text.',
  'How percent-encoding works:',
  'Each unsafe character is converted to its UTF-8 bytes, and each byte is written as a percent sign followed by two hexadecimal digits. A space becomes %20, an ampersand becomes %26, and the euro sign € (three bytes in UTF-8) becomes %E2%82%AC. Decoding reverses the process. The rules are defined in RFC 3986, the standard for URI syntax.',
  'What this tool encodes:',
  'The encoder uses JavaScript\'s encodeURIComponent and additionally encodes ! \' ( ) *, which encodeURIComponent leaves untouched, so the output contains only RFC 3986 unreserved characters. It is designed for a single component of a URL, such as one query parameter value or one path segment. It encodes reserved characters like /, ?, &, =, and #, which is exactly what you want when the value itself contains them. For example, if a search term is "salt & pepper", it must become salt%20%26%20pepper; otherwise the & would be read as the start of a new parameter. Do not run a complete URL through component encoding, because its own slashes and question mark will also be encoded and the link will break. Encode each value separately and then assemble the URL.',
  'Plus signs and spaces:',
  'HTML forms submitted with the application/x-www-form-urlencoded format represent spaces as +, while RFC 3986 uses %20. When decoding, this tool converts + to a space so that form-encoded query strings decode correctly. If your data contains a literal plus sign, it should have been encoded as %2B.',
  'Common uses:',
  'Building query strings for API requests, debugging redirect URLs and OAuth callback parameters, reading tracking parameters (utm_source and similar) in marketing links, creating mailto: links with a pre-filled subject and body, and decoding garbled URLs copied from logs or browser address bars.',
];

export const TOOL_FAQS = [
  {
    question: 'What is URL encoding?',
    answer: 'Also called percent-encoding, it replaces characters that are not allowed in URLs with a % followed by their byte value in hexadecimal. A space becomes %20 and & becomes %26.',
  },
  {
    question: 'Should I encode the whole URL?',
    answer: 'No. Encode each parameter value or path segment separately, then join them. Encoding a full URL also encodes its :, /, and ? characters, which breaks the link.',
  },
  {
    question: 'Why is a space sometimes + and sometimes %20?',
    answer: 'HTML form submissions use + for spaces, while the URI standard uses %20. Both are common in query strings. This decoder treats + as a space; a literal plus should be written as %2B.',
  },
  {
    question: 'What is the difference between encodeURI and encodeURIComponent?',
    answer: 'encodeURI is meant for complete URLs and leaves characters like /, ?, &, and = alone. encodeURIComponent, which this tool uses, encodes those too, making it the right choice for individual parameter values.',
  },
  {
    question: 'Why do I get "Malformed URI component" when decoding?',
    answer: 'The input contains a % that is not followed by two valid hex digits, or a sequence of bytes that is not valid UTF-8. Check for a literal % sign that should have been encoded as %25.',
  },
  {
    question: 'How are emoji and non-English characters encoded?',
    answer: 'They are converted to UTF-8 bytes and each byte is percent-encoded. For example, é becomes %C3%A9 and 😀 becomes %F0%9F%98%80.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Paste the text or URL component into the input box.",
    "Click Encode URL to percent-encode it, or Decode URL to turn %XX sequences (and + signs) back into characters.",
    "Use Swap to move the output back into the input, for example to undo double encoding step by step.",
    "Copy the result and insert it into the query string or path segment where it belongs."
  ],
  "examples": [
    {
      "title": "Encode a value containing & and =",
      "input": "name=Jane Doe&city=São Paulo",
      "output": "name%3DJane%20Doe%26city%3DS%C3%A3o%20Paulo",
      "explanation": "Every reserved character is encoded, so the whole string can be used safely as a single parameter value. \"ã\" becomes two bytes in UTF-8: %C3%A3."
    },
    {
      "title": "Decode a form-style query",
      "input": "C%2B%2B+tutorial",
      "output": "C++ tutorial",
      "explanation": "%2B is a literal plus sign, while a bare + in a query string means a space, as in HTML form submissions."
    },
    {
      "title": "A stray percent sign",
      "input": "100%",
      "output": "Malformed URI component: every \"%\" must be followed by two hex digits (use %25 for a literal \"%\").",
      "explanation": "A literal percent sign must itself be encoded as %25."
    }
  ],
  "pitfalls": [
    {
      "problem": "%2520 appears in your URLs",
      "fix": "The value was encoded twice (%25 is an encoded %). Encode each value exactly once, at the point where it is inserted into the URL."
    },
    {
      "problem": "Encoding a whole URL breaks it",
      "fix": "Encoding https://… turns : and / into %3A and %2F. Encode only the individual values, then assemble the URL around them."
    },
    {
      "problem": "Plus signs turn into spaces on the server",
      "fix": "In query strings, + means a space. Encode literal plus signs as %2B (this tool does) so phone numbers and \"C++\" arrive intact."
    }
  ]
};
