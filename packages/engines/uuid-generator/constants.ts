export const DEFAULT_QUANTITY = 5;
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 100;

export const TOOL_METADATA = {
  title: 'UUID / GUID Generator',
  description: 'Generate unique UUID (v4 and v1) strings instantly. Configure count, casing, and hyphens with local browser execution.',
  slug: 'uuid-generator',
  category: 'developer-tools',
};

export const TOOL_FAQS = [
  {
    question: 'What is a UUID?',
    answer: 'A UUID (Universally Unique Identifier) is a 128-bit number used to uniquely identify information in computer systems without significant central coordination.',
  },
  {
    question: 'What is the difference between UUID v1 and v4?',
    answer: 'UUID v1 is time-based: it encodes the moment it was created (in 100-nanosecond steps since 1582) plus a clock sequence and a 48-bit node ID. Traditionally the node is the machine\'s MAC address; browsers cannot read it, so this tool uses a random node ID as RFC 4122 allows. UUID v4 is generated entirely from random numbers and reveals nothing about when it was made.',
  },
  {
    question: 'Are these UUIDs safe to use in database keys?',
    answer: 'Yes. The chance of a collision (generating duplicate UUIDs) is virtually zero, making them excellent choices for database keys, transaction IDs, and identifiers.',
  },
  {
    question: 'What is a GUID and how does it differ from a UUID?',
    answer: 'GUID stands for Globally Unique Identifier, which is Microsoft\'s implementation of the UUID standard. In practice, GUIDs and UUIDs are identical in structure and represent the same standard, though the term GUID is more common in Microsoft environments (like C#, SQL Server, and Active Directory).',
  },
  {
    question: 'Could two generated UUIDs ever collide?',
    answer: 'While a collision is mathematically possible, the probability is astronomical. For UUID v4, the number of possible unique keys is 2^122 (approximately 5.3 undecillion). To put this in perspective, if you generated 1 billion UUIDs per second for 85 years, the chance of a single collision would be about 50%.',
  },
  {
    question: 'Does this generator store my generated UUIDs?',
    answer: 'No. The Jumpytools UUID generator executes entirely client-side using standard Web Crypto APIs available in modern browsers. No server calls are made, and your generated keys are never saved, keeping them secure for API credentials, tokens, or private database IDs.',
  },
];

export const TOOL_ABOUT = [
  'A Universally Unique Identifier (UUID), also referred to as a Globally Unique Identifier (GUID) in Windows ecosystems, is a 128-bit label used to uniquely tag resources across computer systems. The beauty of the UUID standard is that it allows independent systems to generate identifiers without needing a central coordinator or registrar. This is incredibly useful for database primary keys, session tokens, transaction logs, and distributed storage systems where ID collisions must be prevented.',
  'Understanding UUID Formats and Versions:',
  'A standard UUID is represented as a 36-character string consisting of 32 hexadecimal characters grouped by hyphens in an 8-4-4-4-12 pattern (e.g., 123e4567-e89b-12d3-a456-426614174000). Our generator lets you produce both Version 4 and Version 1 identifiers depending on your requirements:',
  '• Version 4 (Randomly Generated): The most widely used type of UUID. Out of its 128 bits, 122 bits are generated completely at random, while 6 bits are reserved for standard version indicators. This is ideal for most applications because it contains no traceable computer identifiers or creation timestamps, ensuring maximum privacy.',
  '• Version 1 (Time and Node-Based): Built from the current timestamp, a clock sequence, and a 48-bit node ID. Classic implementations use the hardware MAC address as the node; because a browser cannot access it, this generator uses a random node ID with the multicast bit set, as RFC 4122 recommends, so no hardware details are exposed. IDs created in the same session share the node and sort roughly by creation time, but anyone can still decode the exact creation timestamp, which can be a privacy concern in public APIs.',
  'Common Developer Use Cases:',
  '• Database Primary Keys: Replace auto-incrementing integer IDs with UUIDs. This prevents external users from guessing your total user count or predicting resources via simple sequential ID guessing (sequential enumeration attacks).',
  '• Microservices Integration: Assign a unique Correlation ID or Request ID to incoming API requests to trace logs across complex distributed services.',
  '• Temporary Tokens: Generate random, non-guessable confirmation keys, password reset links, or session tokens client-side.',
  'Zero-Server Privacy Guarantee:',
  'Security is paramount when generating keys that might be used for authorization tokens or critical database indexes. Unlike other online generators that make network requests to a backend server to generate random strings, our generator utilizes the browser\'s secure `crypto.getRandomValues()` API. All operations complete inside your browser sandbox, ensuring your generated values are 100% private and protected from network eavesdropping.',
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Pick Version 4 (Random) for almost everything, or Version 1 (Time-based) only if a system needs it.",
    "Set Quantity (1-100) to the number of IDs you need.",
    "Toggle Uppercase and Hyphens to match the format your database or API expects.",
    "Click Generate UUIDs, then copy a single ID or use Copy All to copy the whole list, one per line."
  ],
  "examples": [
    {
      "title": "Version 4, default formatting (sample)",
      "input": "Version 4 · Quantity 1 · lowercase · hyphens on",
      "output": "3b241101-e2bb-4255-8caf-4136c566a962",
      "explanation": "Every v4 UUID is random. The 4 at the start of the third group marks the version, and the first digit of the fourth group is always 8, 9, a or b."
    },
    {
      "title": "Uppercase without hyphens (sample)",
      "input": "Version 4 · Quantity 1 · Uppercase on · Hyphens off",
      "output": "3B241101E2BB42558CAF4136C566A962",
      "explanation": "The same 128-bit value as 32 hex characters. Some systems such as SQL Server exports and older APIs expect this compact form."
    }
  ],
  "pitfalls": [
    {
      "problem": "Using a UUID as a secret link or reset token",
      "fix": "UUIDs are designed to be unique, not unguessable, and v1 includes a timestamp. Use a dedicated random token with an expiry for anything security-sensitive."
    },
    {
      "problem": "Random v4 keys slow down database inserts",
      "fix": "On very large tables, random keys fragment B-tree indexes. Consider time-ordered UUID v7 from your database or language library for primary keys."
    },
    {
      "problem": "\"Duplicate\" UUIDs that differ only in case",
      "fix": "UUIDs are case-insensitive, but string comparisons are not. Pick one case (lowercase is the standard) and normalise IDs before comparing or storing them."
    }
  ]
};
