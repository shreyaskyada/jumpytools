export const TOOL_METADATA = {
  title: 'BMI Calculator',
  description:
    'Calculate your Body Mass Index (BMI), BMI Prime, and Ponderal Index instantly. Review detailed weight categories, risk evaluations, and target thresholds.',
  slug: 'bmi-calculator',
  category: 'math-calc',
};

export const TOOL_FAQS = [
  {
    question: 'What is BMI (Body Mass Index)?',
    answer:
      'Body Mass Index (BMI) is a simple numerical measurement of body fat based on height and weight. It is widely used as a screening tool to identify whether an individual is underweight, normal weight, overweight, or obese.',
  },
  {
    question: 'What is BMI Prime?',
    answer:
      'BMI Prime is the ratio of your calculated BMI to the upper limit of the normal weight BMI range (typically 25 kg/m²). A BMI Prime less than 0.74 indicates thinness, 0.74 to 1 is normal, and greater than 1.0 is overweight.',
  },
  {
    question: 'How is the Ponderal Index different from BMI?',
    answer:
      'While BMI divides weight by height squared, the Ponderal Index (PI) divides weight by height cubed (weight/height³). This makes the Ponderal Index more reliable for comparing body shapes among very tall or very short individuals.',
  },
  {
    question: 'What are the risks of being overweight?',
    answer:
      'According to the CDC, being overweight increases the risk of high blood pressure, high cholesterol, type II diabetes, coronary heart disease, strokes, gallbladder disease, sleep apnea, osteoarthritis, and certain cancers.',
  },
  {
    question: 'What are the risks of being underweight?',
    answer:
      'Being underweight is associated with risks such as malnutrition, vitamin deficiencies, anemia, osteoporosis (bone weakness), decreased immune function, growth issues in teenagers, and hormonal imbalances.',
  },
  {
    question: 'What is a healthy BMI for adults?',
    answer: 'The WHO defines 18.5 to 24.9 as the normal range for adults. Below 18.5 is underweight, 25 to 29.9 is overweight, and 30 or above is obese. Some guidelines use lower cut-offs for people of Asian descent.',
  },
];

export const TOOL_ABOUT = [
  'The BMI Calculator computes your Body Mass Index, BMI Prime, and Ponderal Index instantly. It supports both metric and imperial measurement systems, providing immediate classification feedback.',
  'By evaluating height and weight parameters client-side in your browser, the tool maps your results onto standard World Health Organization (WHO) ranges: Severe Thinness (< 16), Moderate Thinness (16 - 17), Mild Thinness (17 - 18.5), Normal (18.5 - 25), Overweight (25 - 30), and Obese classes I, II, and III.',
  'While BMI is a useful screening tool for 90-95% of the population, it does not directly measure body composition or distinguish between muscle and fat mass. Muscular individuals, older adults, and children have varying body composition parameters that should be considered alongside BMI outcomes.',
  'How BMI is calculated:',
  'BMI is weight in kilograms divided by height in metres squared. For a person who weighs 70 kg and is 1.75 m tall: 70 ÷ (1.75 × 1.75) = 70 ÷ 3.0625 = 22.9, which is in the normal range. In imperial units the formula is weight in pounds × 703 ÷ height in inches squared. The calculator also shows BMI Prime (your BMI divided by 25, the upper limit of the normal range) and the Ponderal Index (weight divided by height cubed), which is less distorted for very tall and very short people.',
  'Limitations you should know about:',
  'BMI cannot tell muscle from fat, so athletes and people who do strength training are often classed as overweight despite low body fat. It also does not show where fat is stored; fat around the waist carries more health risk than fat elsewhere, which is why doctors often measure waist circumference too. Several health bodies, including the WHO for some Asian populations, recommend lower thresholds because health risks rise at lower BMI values in those groups.',
  'Children and teenagers:',
  'The adult categories on this page do not apply to anyone under 18. For children and teens, BMI is compared against age- and sex-specific growth charts and expressed as a percentile, so a child\'s result should be interpreted by a paediatrician or with an official BMI-for-age chart.',
  'This calculator provides general information only and is not a medical diagnosis. If you are concerned about your weight or health, speak with a doctor or registered dietitian.',
];

// Practical, tool-specific content rendered by the web ToolLayout ("How to use", "Examples",
// "Common problems"). Deterministic example outputs were produced by this engine.
export const TOOL_GUIDE = {
  "steps": [
    "Choose Metric (kg/cm) or Imperial (lbs/ft) under Calculator Options.",
    "Enter your height and weight.",
    "Read your BMI and its category on the BMI Range Scale (WHO adult categories).",
    "Check the Healthy Weight Range for your height and the extra measures: BMI Prime and the Ponderal Index."
  ],
  "examples": [
    {
      "title": "Within the healthy range",
      "input": "Height 175 cm · Weight 70 kg",
      "output": "BMI 22.9 · Normal weight · Healthy range 56.7–76.3 kg · BMI Prime 0.91",
      "explanation": "70 ÷ 1.75² = 22.9. A BMI Prime below 1.0 means the BMI is under the upper limit of the healthy range (25)."
    },
    {
      "title": "Above the healthy range",
      "input": "Height 160 cm · Weight 85 kg",
      "output": "BMI 33.2 · Obese · Healthy range 47.4–63.7 kg · 21.3 kg above the normal range",
      "explanation": "The healthy range is BMI 18.5–24.9 converted to kilograms for this height."
    }
  ],
  "pitfalls": [
    {
      "problem": "A muscular person is classed as overweight",
      "fix": "BMI cannot tell muscle from fat. Athletes and strength-trained people often score high; waist measurement or body-fat tests give a better picture."
    },
    {
      "problem": "Using adult categories for a child or teenager",
      "fix": "Under 18, BMI must be compared with age- and sex-specific percentile charts. These adult categories do not apply."
    },
    {
      "problem": "Treating BMI as a diagnosis",
      "fix": "BMI is a screening measure for populations. Cut-offs also differ for some groups; for example, WHO suggests lower action points for many Asian populations. Discuss results with a health professional."
    }
  ]
};
