export const TOOL_METADATA = {
  title: 'Random Number Generator',
  description: 'Generate truly random numbers or sequences instantly. Customize ranges, length, and formatting.',
  slug: 'number-randomizer',
  category: 'text-content',
  fullWidth: true,
};

export const MAX_COUNT = 10000;

export const TOOL_ABOUT = [
  'The Random Number Generator picks one or more whole numbers between a minimum and a maximum you choose, with both ends included. Set how many numbers you need, decide whether the same number may appear more than once, choose whether the results should be sorted ascending, descending, or left in draw order, and pick spaces, commas, or new lines as the separator so the output can be pasted wherever you need it.',
  'With or without duplicates:',
  'The "allow duplicates" option changes the kind of draw you are doing. With duplicates allowed, each number is drawn independently, like rolling a die several times: rolling a 4 does not stop the next roll being a 4. With duplicates turned off, the tool draws from a pool and removes each number once it is picked, like drawing raffle tickets from a hat. In that mode you can never get more numbers than exist in the range: ask for 15 unique numbers from 1 to 10 and you will receive all 10, in random order.',
  'Common uses:',
  'Pick a winning raffle ticket number, choose random rows from a spreadsheet for a quality check, generate test data for a form, roll dice for a tabletop game (1–6, 1–20), select random page numbers for a reading exercise, or draw lottery-style picks for fun. Teachers use it to call on students by roll number and to create random arithmetic practice problems.',
  'How random is it?',
  'The numbers come from the browser\'s built-in random number generator. The result is uniformly distributed, so every number in the range is equally likely, which makes it suitable for games, classroom activities, sampling, and test data. It is not a certified source of randomness, so do not use it for gambling, official lotteries, or generating secrets such as PINs and passwords; use the Password Generator for anything security-related.',
];

export const TOOL_FAQS = [
  {
    question: 'Are the minimum and maximum included?',
    answer: 'Yes. A range of 1 to 10 can return both 1 and 10.',
  },
  {
    question: 'What does "allow duplicates" do?',
    answer: 'When on, every number is drawn independently and can repeat, like rolling dice. When off, each number can appear only once, like drawing tickets from a hat.',
  },
  {
    question: 'Why did I get fewer numbers than I asked for?',
    answer: 'With duplicates turned off, the count is capped at the size of the range. From 1 to 20 there are only 20 unique numbers, so asking for 25 returns all 20 in random order.',
  },
  {
    question: 'How do I simulate a dice roll?',
    answer: 'Set the minimum to 1 and the maximum to the number of sides (6 for a normal die, 20 for a d20), allow duplicates, and set the count to the number of dice.',
  },
  {
    question: 'Can I use this for a lottery or official prize draw?',
    answer: 'It is fine for informal draws among friends or in a classroom. Official lotteries and regulated competitions require certified, auditable random number generators.',
  },
  {
    question: 'Can I generate negative numbers?',
    answer: 'Yes. Enter a negative minimum, for example -50 to 50, and numbers are drawn from the whole range.',
  },
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Set Min Range and Max Range. Both ends are included.",
    "Choose how many Numbers to Generate (up to 10,000).",
    "Decide whether to Allow Duplicates, and pick a Sort Order and Delimiter for the output.",
    "Click Generate, then copy the result."
  ],
  "examples": [
    {
      "title": "Six unique lottery-style numbers (sample)",
      "input": "Min 1 · Max 49 · Generate 6 · Allow Duplicates off · Ascending · Comma",
      "output": "4, 11, 23, 30, 38, 47",
      "explanation": "With duplicates off, each number can appear only once, like balls drawn from a drum."
    },
    {
      "title": "Dice rolls (sample)",
      "input": "Min 1 · Max 6 · Generate 10 · Allow Duplicates on · Space",
      "output": "3 6 1 1 4 2 6 5 3 2",
      "explanation": "With duplicates on, every draw is independent, so repeats such as 1 1 are expected."
    }
  ],
  "pitfalls": [
    {
      "problem": "Fewer numbers came back than requested",
      "fix": "With duplicates off, you cannot draw more unique numbers than the range contains. Asking for 20 unique numbers between 1 and 10 returns 10. Widen the range or allow duplicates."
    },
    {
      "problem": "A \"random\" result has a suspicious pattern",
      "fix": "Runs and repeats happen naturally in random data. Five odd numbers in a row is not evidence of bias."
    },
    {
      "problem": "Generating PINs or security codes",
      "fix": "This tool uses the browser's standard random generator. For passwords, PINs and keys, use the Password Generator, which uses a cryptographically secure source."
    }
  ]
};
