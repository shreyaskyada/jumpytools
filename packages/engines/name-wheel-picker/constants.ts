export const COLORS = [
  '#3b82f6', // blue-500
  '#8b5cf6', // violet-500
  '#d946ef', // fuchsia-500
  '#f43f5e', // rose-500
  '#f97316', // orange-500
  '#eab308', // yellow-500
  '#10b981', // emerald-500
  '#0ea5e9', // sky-500
  '#6366f1', // indigo-500
  '#ec4899', // pink-500
];

export const DEFAULT_NAMES = 'Alice\nBob\nCharlie\nDavid\nEve\nFrank\nGrace\nHannah';

export const TOOL_METADATA = {
  title: 'Name Random Picker (Wheel)',
  description:
    'Spin the wheel to pick a random name! A fun and interactive student random picker, perfect for classrooms and giveaways.',
  slug: 'name-wheel-picker',
  category: 'utility-tools',
};

export const TOOL_FAQS = [
  {
    question: 'Is every name equally likely to be picked?',
    answer: 'Yes. Each line gets an equal slice of the wheel and the stopping angle is random, so each entry has the same probability. If a name appears twice, it has twice the chance.',
  },
  {
    question: 'How do I add names?',
    answer: 'Type or paste names into the text box, one per line. You can paste a column copied from a spreadsheet or a class list. Empty lines are ignored.',
  },
  {
    question: 'Can I remove the winner so they are not picked again?',
    answer: 'Yes. Delete the winner\'s line from the list before spinning again. The wheel redraws instantly with the remaining names.',
  },
  {
    question: 'Can I use this for an online giveaway?',
    answer: 'It is suitable for casual giveaways where you show the spin to your audience, such as on a live stream. For giveaways with legal rules or valuable prizes, use a dedicated, auditable draw service.',
  },
  {
    question: 'How many names can the wheel hold?',
    answer: 'There is no fixed limit, but slices become very thin above roughly 100 names, which makes labels hard to read. For large lists, consider the List Randomizer to shuffle names instead.',
  },
  {
    question: 'Why does the wheel spin for different lengths of time?',
    answer: 'The duration and number of turns are randomized on every spin so the result cannot be predicted from how long the wheel spins.',
  },
];

export const TOOL_ABOUT = [
  'The Name Wheel Picker is a spinning wheel for choosing one name at random from a list. Teachers use it to pick who answers the next question, streamers and community managers use it for giveaways, and teams use it to decide who presents first at stand-up. Paste or type one name per line, press spin, and the wheel decelerates smoothly before landing on the winner, which is announced in a pop-up.',
  'How the pick is made:',
  'Each spin lasts between four and six seconds and rotates the wheel between five and ten full turns, with both values chosen at random. The rotation slows down using an ease-out curve so it looks like a real wheel losing momentum. When the wheel stops, the name under the pointer is the winner. Every name occupies an equal slice of the wheel, so every entry has the same chance of being selected.',
  'Getting a fair result:',
  'Because each line is one slice, adding a name twice doubles that person\'s chance. That is useful if you want weighted entries, for example one extra entry for each correct quiz answer, but check for accidental duplicates before a giveaway. Blank lines are ignored. If you want to remove a winner before the next spin, delete their line so they cannot be picked twice.',
  'Classroom ideas:',
  'Beyond picking students to answer, the wheel works for choosing a reading partner, assigning presentation order, picking a topic for a short writing exercise, or deciding which question from a list to discuss. Projecting the wheel on a screen makes the choice visibly fair, which reduces arguments about favouritism.',
  'Where not to use it:',
  'The wheel uses the browser\'s standard random number generator. It is fair for classroom and social use, but it is not an audited system. For prize draws with legal requirements, lotteries, or anything involving money, use a certified draw service and keep records of the process.',
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Type or paste the names into Enter Names (one per line). Each name gets its own colored slice.",
    "Click SPIN in the centre of the wheel to start it (you need at least two names).",
    "Wait for the wheel to stop. The winner is announced in a pop-up.",
    "Click Spin Again for another round, or edit the list to remove the winner first."
  ],
  "examples": [
    {
      "title": "Pick a presenter for stand-up (sample)",
      "input": "Alice\nBob\nCharlie\nDavid\nEve",
      "output": "We Have a Winner! Charlie",
      "explanation": "Each of the five names has an equal 20% chance, because every slice is the same size."
    },
    {
      "title": "Give one option better odds",
      "input": "Pizza\nPizza\nSushi\nTacos",
      "output": "Pizza has a 50% chance; Sushi and Tacos 25% each",
      "explanation": "Adding a name twice gives it two slices. This is a simple way to weight the draw openly."
    }
  ],
  "pitfalls": [
    {
      "problem": "The same person keeps winning",
      "fix": "Each spin is independent, so repeat winners are normal. Remove the winner from the list before spinning again if everyone should get a turn."
    },
    {
      "problem": "Long names are hard to read on the wheel",
      "fix": "Use first names or short labels. With many entries the slices get thin, so a list of 30 names or fewer is easiest to read."
    },
    {
      "problem": "Using the wheel for a draw with legal requirements",
      "fix": "The wheel uses the browser's standard random generator and is meant for classrooms, teams and games, not regulated prize draws."
    }
  ]
};
