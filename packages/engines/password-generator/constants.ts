export const DEFAULT_LENGTH = 16;
export const MIN_LENGTH = 6;
export const MAX_LENGTH = 64;

export const CHARSET_LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
export const CHARSET_UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const CHARSET_NUMBERS = '0123456789';
export const CHARSET_SYMBOLS = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

export const TOOL_METADATA = {
  title: 'Password Generator',
  description: 'Generate secure, random passwords with custom length, character sets, and a real-time strength indicator. 100% client-side.',
  slug: 'password-generator',
  category: 'security-tools',
};

export const TOOL_FAQS = [
  {
    question: 'Are the generated passwords truly random?',
    answer: 'Yes. Characters are chosen with the browser\'s cryptographically secure random generator (crypto.getRandomValues) using rejection sampling, so there are no predictable patterns or bias.',
  },
  {
    question: 'Are my passwords stored or sent anywhere?',
    answer: 'No. The password is generated in your browser and exists only on your screen until you copy it. Nothing is sent to a server or saved.',
  },
  {
    question: 'How long should my password be?',
    answer: 'At least 12 characters for ordinary accounts and 16 or more for email, banking, and password manager master passwords. Longer is always better.',
  },
  {
    question: 'Is a long password without symbols safe?',
    answer: 'Yes, if it is long enough. A 20-character password of letters and numbers is stronger than a 10-character password with every symbol, because length adds more possibilities than extra character types.',
  },
  {
    question: 'How is the strength score calculated?',
    answer: 'The meter awards points for length (more than 8, 12 or more, and 16 or more characters), for mixing upper and lower case, and for including both numbers and symbols, then rates the result from Weak to Strong.',
  },
  {
    question: 'How do I remember random passwords?',
    answer: 'You should not have to. Use a password manager to store them, and memorize only the master password, ideally a long passphrase of several random words.',
  },
];

export const TOOL_ABOUT = [
  'The Password Generator creates random passwords from 6 to 64 characters long using any combination of lowercase letters, uppercase letters, numbers, and symbols. When a character type is selected, at least one character of that type is guaranteed to appear. A strength meter rates the result, and the password can be copied with one click and regenerated as many times as you like.',
  'How the passwords are generated:',
  'Each character is picked using your browser\'s cryptographically secure random number generator (the Web Crypto API\'s crypto.getRandomValues), the same source browsers use for encryption keys. Selection uses rejection sampling so every character in the chosen set is exactly equally likely. Generation happens on your device; the password is never sent over the network or stored.',
  'What makes a password strong:',
  'Strength comes from the number of possible passwords an attacker would need to try, which grows with both length and the size of the character set. A 12-character password using all four character types has about 95^12 (roughly 5 × 10^23) possibilities. Length matters more than complexity: each extra character multiplies the possibilities by the size of the set, so a 16-character password is vastly stronger than a 10-character one with the same character types. Current NIST guidance (SP 800-63B) recommends favoring length and checking passwords against known breached lists rather than forcing frequent changes.',
  'Using generated passwords safely:',
  'A random password is only useful if you use it once. Reusing a password across sites means a breach at one site exposes all the others, which is how most account takeovers happen. Store generated passwords in a password manager such as Bitwarden, 1Password, or the one built into your browser or phone, and turn on two-factor authentication for important accounts like email and banking.',
  'Symbols and compatibility:',
  'Some older websites reject certain symbols or limit length. If a site refuses a generated password, regenerate it without symbols and compensate by making it a few characters longer.',
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Set Password Length with the slider. Use at least 16 characters for important accounts (the tool allows 6 to 64).",
    "Choose the Character Types: uppercase, lowercase, numbers and symbols. Turn off symbols only if a site rejects them, and add length instead.",
    "Click Regenerate until you have a password, then copy it with the copy button.",
    "Save it straight into your password manager rather than writing it down."
  ],
  "examples": [
    {
      "title": "A strong general-purpose password (sample)",
      "input": "Length 16 · uppercase, lowercase, numbers, symbols",
      "output": "q7#Vm2!xR9@tLp4$",
      "explanation": "16 characters from a 91-character set is about 104 bits of entropy, far beyond what any offline attack can search."
    },
    {
      "title": "A site that forbids symbols (sample)",
      "input": "Length 20 · uppercase, lowercase, numbers",
      "output": "K4mT9vQ2xZ7pR1wL8nB3",
      "explanation": "Without symbols each character carries slightly less entropy, so four extra characters keep the password at about 119 bits."
    }
  ],
  "pitfalls": [
    {
      "problem": "The site rejects the generated password",
      "fix": "Some sites limit length or allowed symbols. Read their rules, turn off symbols if needed, and use the longest length they accept."
    },
    {
      "problem": "Reusing one strong password on several sites",
      "fix": "If any site is breached, attackers try the same password everywhere. Generate a different password for every account and store them in a password manager."
    },
    {
      "problem": "Characters such as l, 1, O and 0 are hard to read",
      "fix": "This only matters if you type the password by hand. Copy and paste it instead; if you must type it often, use a long passphrase of random words."
    }
  ]
};
