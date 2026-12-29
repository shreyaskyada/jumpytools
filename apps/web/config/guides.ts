// Guide registry. Lightweight metadata only — safe to import from client
// components (ToolLayout uses it for "Related guides"). Article bodies live in
// `content/guides/<slug>.md` and are read on the server by `lib/guides.ts`.

export interface GuideMeta {
  slug: string;
  title: string;
  /** Meta description and card summary (aim for 140–160 characters). */
  description: string;
  /** One of the category ids in config/categories.ts. */
  category: string;
  /** Tool slugs this guide teaches; shown as CTAs and used for tool → guide links. */
  tools: string[];
  /** ISO dates (YYYY-MM-DD). */
  published: string;
  updated: string;
}

export const guides: GuideMeta[] = [
  {
    slug: 'json-syntax-errors',
    title: 'Common JSON Syntax Errors and How to Fix Them',
    description:
      'The ten JSON errors that break parsers most often — trailing commas, single quotes, unquoted keys, comments and more — with the exact fix for each.',
    category: 'developer-tools',
    tools: ['json-formatter'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'json-vs-yaml',
    title: 'JSON vs YAML: Differences, Pitfalls, and When to Use Each',
    description:
      'A practical comparison of JSON and YAML: syntax, comments, types, the Norway problem, security, and which format fits APIs, config files and CI pipelines.',
    category: 'developer-tools',
    tools: ['json-formatter'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'debug-jwt-verification-errors',
    title: 'How to Debug a JWT That Fails Verification',
    description:
      'A step-by-step checklist for "invalid signature", "jwt expired" and "invalid audience" errors: decode the token, check the algorithm, key, claims and clock.',
    category: 'developer-tools',
    tools: ['jwt-decoder', 'jwt-generator', 'timestamp-converter'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'regex-cheat-sheet',
    title: 'Regex Cheat Sheet: JavaScript Regular Expressions with Examples',
    description:
      'Every regex building block you need in JavaScript — character classes, quantifiers, groups, lookarounds and flags — with tested patterns for emails, dates and more.',
    category: 'developer-tools',
    tools: ['regex-tester'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'unix-timestamps-explained',
    title: 'Unix Timestamps Explained: Seconds, Milliseconds, and Time Zones',
    description:
      'What a Unix timestamp is, how to tell seconds from milliseconds, why timestamps have no time zone, and how to avoid the off-by-hours bugs they cause.',
    category: 'developer-tools',
    tools: ['timestamp-converter', 'timezone-converter'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'uuid-versions-explained',
    title: 'UUID v1 vs v4 vs v7: Which UUID Version Should You Use?',
    description:
      'How UUID versions 1, 4 and 7 are built, how likely a collision really is, and which version to choose for database keys, public IDs and distributed systems.',
    category: 'developer-tools',
    tools: ['uuid-generator'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'url-encoding-explained',
    title: 'URL Encoding Explained: Percent-Encoding and Common Bugs',
    description:
      'Which characters must be percent-encoded, encodeURI vs encodeURIComponent, why + sometimes means a space, and how to fix double-encoded URLs.',
    category: 'developer-tools',
    tools: ['url-encoder-decoder'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'base64-images-data-uris',
    title: 'Base64 Images and Data URIs: When Inlining Helps and When It Hurts',
    description:
      'How Base64 data URIs work, why they make files about 33% larger, and when inlining an image in HTML, CSS or JSON is actually worth it.',
    category: 'developer-tools',
    tools: ['base64-image-converter', 'image-compressor'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'jpeg-png-webp-guide',
    title: 'JPEG vs PNG vs WebP: Choosing and Compressing Image Formats',
    description:
      'Which image format to use for photos, screenshots, logos and transparency, what quality setting to pick, and how to shrink images without visible loss.',
    category: 'image-tools',
    tools: ['image-converter', 'image-compressor'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'md5-vs-sha256',
    title: 'MD5 vs SHA-1 vs SHA-256: Choosing a Hash Function',
    description:
      'What cryptographic hashes are for, why MD5 and SHA-1 are broken for security, when SHA-256 is right, and why none of them should store passwords.',
    category: 'security-tools',
    tools: ['hash-generator'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'password-strength-entropy',
    title: 'How Strong Is a Password? Entropy, Length, and Passphrases',
    description:
      'How password strength is measured in bits of entropy, why length beats complexity, how long cracking really takes, and how to pick a password you can keep.',
    category: 'security-tools',
    tools: ['password-generator'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'hex-rgb-hsl-cmyk',
    title: 'HEX, RGB, HSL, and CMYK: Color Formats Explained',
    description:
      'How HEX, RGB, HSL and CMYK describe color, how to convert between them by hand, and which format to use for CSS, design systems and print.',
    category: 'design-color',
    tools: ['color-converter'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'percentage-formulas',
    title: 'Percentage Formulas: Percent Change, Increase, and Reverse Percentages',
    description:
      'The five percentage formulas you actually need — percent of, what percent, percent change, adding or removing a percentage, and finding the original value.',
    category: 'math-calc',
    tools: ['percentage-calculator'],
    published: '2026-12-15',
    updated: '2026-12-15',
  },
  {
    slug: 'zodiac-compatibility-explained',
    title: 'Zodiac Compatibility Explained: Elements, Modalities and Aspects',
    description:
      'How astrologers compare two signs: the zodiac wheel, elements, modalities and aspects, worked examples with real scores, and what the evidence actually says.',
    category: 'fun-games',
    tools: ['zodiac-compatibility'],
    published: '2026-12-17',
    updated: '2026-12-17',
  },
  {
    slug: 'red-flags-vs-green-flags',
    title: 'Red Flags vs Green Flags: How to Tell the Difference in Any Relationship',
    description:
      'The relationship red flags research takes seriously, the “red flags” that really depend on context, the green flags worth noticing, and how to raise a concern.',
    category: 'fun-games',
    tools: ['red-flag-checker'],
    published: '2026-12-17',
    updated: '2026-12-17',
  },
  {
    slug: 'aesthetic-color-palettes',
    title: 'How to Build an Aesthetic Color Palette That Actually Works',
    description:
      'Turn a Pinterest-style palette into a usable color system: give colors roles, pass WCAG contrast, adjust and blend aesthetics, and export to CSS or Tailwind.',
    category: 'design-color',
    tools: ['aesthetic-color-palette', 'color-converter'],
    published: '2026-12-17',
    updated: '2026-12-17',
  },
];

export function getGuideMeta(slug: string): GuideMeta | undefined {
  return guides.find((g) => g.slug === slug);
}

export function getGuidesForTool(toolSlug: string): GuideMeta[] {
  return guides.filter((g) => g.tools.includes(toolSlug));
}
