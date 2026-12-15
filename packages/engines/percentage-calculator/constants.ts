import { PercentageCalculatorState } from './types';

export const TOOL_METADATA = {
  title: 'Percentage Calculator',
  description:
    'Calculate percentages, ratios, percentage increase or decrease, and add or subtract a percent. Free, instant and private, with results that update as you type.',
  slug: 'percentage-calculator',
  category: 'math-calc',
};

export const TOOL_FAQS = [
  {
    question: 'How do you calculate the percentage of a number?',
    answer:
      'To calculate the percentage of a number, convert the percentage into a decimal (divide by 100) and multiply it by the number. For example, to find 20% of 150: (20 / 100) * 150 = 0.2 * 150 = 30.',
  },
  {
    question: 'How do you calculate percentage increase or decrease between two values?',
    answer:
      'Subtract the starting value from the final value, divide the difference by the starting value, and then multiply by 100. For example, from 40 to 50: ((50 - 40) / 40) * 100 = (10 / 40) * 100 = 25% increase.',
  },
  {
    question: 'How do you add or subtract a percentage to/from a base number?',
    answer:
      'To add a percentage, multiply the base number by (1 + percentage/100). To subtract a percentage, multiply by (1 - percentage/100). For example, adding 15% to 100 is 100 * (1 + 0.15) = 115.',
  },
  {
    question: 'How do you find the total value if you know the percentage and parts?',
    answer:
      'Divide the partial value by the percentage (expressed as a decimal or fraction). For example, if 20 is 10% of a number, the total value is 20 / (10 / 100) = 20 / 0.1 = 200.',
  },
  {
    question: 'What are the practical applications of percentage calculations?',
    answer:
      'Percentage calculations are essential for calculating financial interest rates, investment returns, sales taxes, tips, product discounts, profit margins, growth rates, and statistical ratios.',
  },
  {
    question: 'What is the difference between percent and percentage points?',
    answer: 'Percentage points measure the simple difference between two percentages, while percent change measures relative change. Going from 4% to 5% is a rise of 1 percentage point, but a 25% increase.',
  },
];

export const TOOL_ABOUT = [
  'The Percentage Calculator handles the five percentage questions people ask most often, each with its own panel: What is X% of Y? X is what percent of Y? What is the percentage change from X to Y? X is Y% of what total? And what is Y plus or minus X%? Results update as you type, so you can try different values quickly.',
  'The formulas behind each mode:',
  'Percentage of a number: multiply by the percentage and divide by 100, so 15% of 80 = 80 × 15 ÷ 100 = 12. Percentage ratio: divide the part by the whole and multiply by 100, so 30 out of 120 = 30 ÷ 120 × 100 = 25%. Percentage change: subtract the old value from the new one, divide by the old value, and multiply by 100, so going from 80 to 100 is (100 − 80) ÷ 80 × 100 = 25% increase. Total from a part: divide the part by the percentage and multiply by 100, so if 45 is 15% of something, the total is 45 ÷ 15 × 100 = 300. Adding or subtracting a percentage: multiply by (1 + p/100) or (1 − p/100), so 200 plus 18% is 200 × 1.18 = 236.',
  'Mistakes the calculator helps you avoid:',
  'Percentage changes are not symmetrical. A price that drops 20% and then rises 20% does not return to where it started: 100 becomes 80, and 80 plus 20% is 96. Likewise, to undo a 25% increase you need a 20% decrease. Another common error is removing tax by subtracting the tax rate: if a price of 118 includes 18% GST or VAT, the price before tax is 118 ÷ 1.18 = 100, not 118 minus 18% (96.76). Use the "total from a part" logic for reverse calculations like this.',
  'Percent versus percentage points:',
  'When a rate moves from 4% to 5%, it has risen by one percentage point but by 25% in relative terms. News reports about interest rates, election results, and unemployment often mix these up, so check which one is meant.',
  'Everyday uses include working out discounts and sale prices, tips, sales tax and GST, exam scores, salary increases, investment returns, profit margins, and month-over-month growth in business reports.',
];

export const INITIAL_STATE: PercentageCalculatorState = {
  activeMode: 'pctOf',
  pctOf: {
    x: '10',
    y: '200',
    result: 20,
  },
  ratio: {
    x: '50',
    y: '200',
    result: 25,
  },
  change: {
    x: '40',
    y: '50',
    result: 25,
    isIncrease: true,
  },
  total: {
    x: '20',
    y: '10',
    result: 200,
  },
  addSubtract: {
    x: '100',
    y: '15',
    op: 'add',
    result: 115,
  },
};

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Pick the mode that matches your question: Pct of Value, Ratio %, Change %, Total Value or Add/Sub %.",
    "Enter the two numbers. The labels show what each field means, for example \"Starting Value (X)\".",
    "Read the result as you type. Change % also tells you whether it is an increase or a decrease.",
    "Switch modes to check a result the other way round, for example confirm a reverse calculation with Pct of Value."
  ],
  "examples": [
    {
      "title": "What is 18% of 250?",
      "input": "Pct of Value · X = 18 · Y = 250",
      "output": "45",
      "explanation": "0.18 × 250 = 45. Switch to Ratio % with 45 and 250 to get 18% back."
    },
    {
      "title": "Price change from 80 to 100",
      "input": "Change % · Starting Value 80 · Final Value 100",
      "output": "25% · Percentage Increase",
      "explanation": "The change is measured from the starting value: 20 ÷ 80 = 25%. Going from 100 back to 80 is a 20% decrease."
    },
    {
      "title": "Original price before a 25% discount",
      "input": "Total Value · 60 is 75% of what?",
      "output": "80",
      "explanation": "After a 25% discount you pay 75% of the original, so 60 ÷ 0.75 = 80. Adding 25% to 60 (giving 75) is a common mistake."
    }
  ],
  "pitfalls": [
    {
      "problem": "Removing VAT by subtracting the percentage",
      "fix": "120 including 20% VAT is not 120 − 20% = 96. Use Total Value: 120 is 120% of 100, so the price before tax is 100."
    },
    {
      "problem": "A 10% rise then a 10% fall does not return to the start",
      "fix": "The fall is applied to the larger number: 100 → 110 → 99. Successive percentages multiply, they do not cancel."
    },
    {
      "problem": "\"Cannot Divide by Zero\" in Change %",
      "fix": "Percentage change is measured relative to the starting value, so a change from 0 is undefined. Report the absolute change instead."
    }
  ]
};
