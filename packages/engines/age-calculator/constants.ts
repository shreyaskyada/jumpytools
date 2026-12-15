export const ZODIAC_SIGNS = [
  { name: 'Capricorn', month: 1, day: 19 },
  { name: 'Aquarius', month: 2, day: 18 },
  { name: 'Pisces', month: 3, day: 20 },
  { name: 'Aries', month: 4, day: 19 },
  { name: 'Taurus', month: 5, day: 20 },
  { name: 'Gemini', month: 6, day: 20 },
  { name: 'Cancer', month: 7, day: 22 },
  { name: 'Leo', month: 8, day: 22 },
  { name: 'Virgo', month: 9, day: 22 },
  { name: 'Libra', month: 10, day: 22 },
  { name: 'Scorpio', month: 11, day: 21 },
  { name: 'Sagittarius', month: 12, day: 21 },
  { name: 'Capricorn', month: 12, day: 31 },
];

export const CHINESE_ZODIAC = [
  'Rat',
  'Ox',
  'Tiger',
  'Rabbit',
  'Dragon',
  'Snake',
  'Horse',
  'Goat',
  'Monkey',
  'Rooster',
  'Dog',
  'Pig',
];

export const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

export const TOOL_METADATA = {
  title: 'Age Calculator',
  description:
    'Calculate your exact age in years, months, weeks, days, hours, and seconds. View your next birthday countdown, zodiac details, and life milestones.',
  slug: 'age-calculator',
  category: 'math-calc',
};

export const TOOL_FAQS = [
  {
    question: 'How is my exact age calculated?',
    answer:
      'The calculator determines your exact age by finding the precise difference between your date of birth and the target date. It counts full completed years first, then completed months, and finally the remaining days, taking into account varying month lengths and leap years.',
  },
  {
    question: 'Does this age calculator account for leap years?',
    answer:
      'Yes. The calculator fully accounts for leap years by dynamically checking the number of days in February for each year in the calculated range. This ensures your total days lived and exact age breakdown are completely accurate.',
  },
  {
    question: 'Can I calculate my age at a specific date in the past or future?',
    answer:
      'Absolutely. By default, the calculator computes your age relative to today, but you can change the target date input to any date in history or the future to see how old you were or will be at that specific time.',
  },
  {
    question: 'Is my birth date data secure and private?',
    answer:
      'Yes, privacy is guaranteed. All calculations are performed locally in your browser using JavaScript. None of your personal date parameters are sent to our servers or stored anywhere.',
  },
  {
    question: 'How are the heartbeat and breath counts estimated?',
    answer:
      'The milestone statistics are fun estimates based on typical human averages. We calculate heartbeats using an average resting heart rate of 75 beats per minute (bpm), breaths based on an average rate of 16 breaths per minute, and sleep hours assuming an average of 8 hours of sleep per day.',
  },
  {
    question: 'What day of the week was I born on?',
    answer: 'The calculator shows the weekday of your birth date, worked out from the calendar, so you can find out whether you were born on a Monday or a Saturday.',
  },
];

export const TOOL_ABOUT = [
  'The Age Calculator is a highly accurate utility designed to help you determine your exact age between any two dates. By default, it calculates your age relative to the current day, but you can customize the target date to calculate your age at a specific milestone in the future or look back at a date in history.',
  'Calculated completely client-side inside your web browser, our tool ensures your sensitive birth date details never travel over the network or land on external databases, providing complete privacy and data security.',
  'Beyond just years, months, and days, this utility calculates detailed breakdowns including total weeks, hours, minutes, and seconds lived. It also evaluates astrological alignments like your Sun Sign and Chinese Zodiac animal, and features a live countdown timer until your next birthday.',
  'How the exact age is worked out:',
  'Age is counted the way people normally state it: first the number of complete years since your birthday, then complete months, then remaining days. Because months have different lengths (28 to 31 days), the calculator works through the real calendar, including leap years, rather than assuming every month has 30 days, which is why it can differ by a day or two from rough mental arithmetic. The totals for weeks, days, hours, minutes, and seconds are calculated from the exact number of days between the two dates.',
  'Birthdays on 29 February:',
  'People born on a leap day only have a real birthday every four years. In non-leap years, most countries treat 28 February or 1 March as the legal birthday for age-related purposes; this varies by jurisdiction, so check local rules for documents such as driving licences.',
  'Where an exact age is needed:',
  'Exact age matters for school admissions with cut-off dates, sports age categories, retirement and pension eligibility, insurance quotes, visa applications, and medical dosing for children. Setting the target date to a future deadline, such as the first day of a school year, shows exactly how old someone will be on that day.',
  'The fun extras, such as estimated heartbeats, breaths, and hours slept, use population averages and are meant as interesting perspective rather than medical information.',
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Enter the Date of Birth.",
    "Leave Calculate Age At set to today, or choose another date to find someone's age on that day.",
    "Read the exact age in years, months and days, plus the totals in months, weeks, days, hours, minutes and seconds.",
    "See the Next Birthday Countdown, the weekday of birth and the Western and Chinese zodiac signs."
  ],
  "examples": [
    {
      "title": "Exact age on a given date",
      "input": "Born 15 May 1990 · Age at 15 December 2026",
      "output": "36 years, 7 months, 0 days · 13,363 days in total · born on a Tuesday",
      "explanation": "Next birthday: 15 May 2027, a Saturday, in 151 days."
    },
    {
      "title": "A leap-day birthday",
      "input": "Born 29 February 2000 · Age at 15 December 2026",
      "output": "26 years, 9 months, 16 days · next birthday in 76 days (Monday 1 March 2027)",
      "explanation": "In years without 29 February, the calculator counts the birthday on 1 March."
    }
  ],
  "pitfalls": [
    {
      "problem": "The age is one day off from another calculator",
      "fix": "Calculators differ in how they count month ends and leap days. This one counts complete calendar months first, then the remaining days, which is how ages are normally stated."
    },
    {
      "problem": "Checking an age limit on a specific date",
      "fix": "Set Calculate Age At to the deadline (for example the date of an exam or a competition), not today."
    },
    {
      "problem": "The totals look approximate",
      "fix": "Total months, weeks and days are exact counts. Hours, minutes and seconds assume the birth time was midnight, because only the date is entered."
    }
  ]
};
