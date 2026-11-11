export const DEFAULT_COLOR = '#3B82F6';
export const TOOL_METADATA = {
  title: 'Color Converter',
  description: 'Convert between HEX, RGB, HSL, and CMYK color formats instantly with a visual picker.',
  slug: 'color-converter',
  category: 'design-color',
};
export const TOOL_FAQS = [
  {
    question: 'How do I convert HEX to RGB?',
    answer: 'Split the six hex digits into three pairs and convert each pair from base 16 to base 10. For #3B82F6: 3B = 59, 82 = 130, F6 = 246, so the RGB value is rgb(59, 130, 246). Three-digit shorthand such as #FA0 is expanded by doubling each digit to #FFAA00 first.',
  },
  {
    question: 'What is the difference between HSL and HSV/HSB?',
    answer: 'Both use hue and saturation, but the third value differs. In HSL, lightness 100% is always pure white and 50% is the most vivid version of the hue. In HSV (also called HSB, used in Photoshop), value 100% is the most vivid color, and white needs saturation 0%. CSS supports HSL natively, which is why this tool uses it.',
  },
  {
    question: 'Why does my CMYK print look different from the screen?',
    answer: 'Screens mix light (additive RGB) while printers mix ink (subtractive CMYK), and the range of colors each can show is different. Very bright RGB colors often have no exact CMYK equivalent. The converter uses the standard formula without a printer profile, so treat the result as an approximation and request a printed proof for brand-critical colors.',
  },
  {
    question: 'Can I use these values directly in CSS?',
    answer: 'Yes. The HEX, rgb() and hsl() outputs are valid CSS color values. Modern CSS also accepts an alpha channel, for example rgb(59 130 246 / 50%) or an eight-digit HEX like #3B82F680, if you need transparency.',
  },
  {
    question: 'How do I make a lighter or darker shade of a color?',
    answer: 'Convert it to HSL and change only the lightness value. For example hsl(217, 91%, 60%) becomes a darker shade at hsl(217, 91%, 45%) and a lighter tint at hsl(217, 91%, 75%), while keeping the same hue and saturation.',
  },
  {
    question: 'Is HEX case-sensitive?',
    answer: 'No. #3b82f6 and #3B82F6 are the same color. Uppercase is common in design tools and lowercase is common in code style guides; pick one and use it consistently.',
  },
];
export const TOOL_ABOUT = [
  'Colors on the web are written in several notations that all describe the same thing. HEX (#3B82F6) is what you copy out of a design file, RGB (rgb(59, 130, 246)) is how the browser stores it, HSL (hsl(217, 91%, 60%)) is the notation designers reach for when they want a lighter or darker version of a color, and CMYK (cyan, magenta, yellow, key/black) is the language of print. This converter takes a color in any of those forms, or from the visual picker, and shows the equivalent value in every other format so you can paste it straight into CSS, Figma, a Tailwind config, or a print brief.',
  'How the conversions work:',
  'HEX is just RGB written in base 16: each pair of hex digits is one channel from 00 (0) to FF (255), so #3B82F6 means red 59, green 130, blue 246. HSL is computed from RGB by finding the brightest and darkest channel. Lightness is the average of the two, saturation describes how far apart they are, and hue is the angle on the color wheel (0° red, 120° green, 240° blue) determined by which channel is dominant. CMYK is derived by first calculating K (black) as 1 minus the brightest channel, then working out how much cyan, magenta, and yellow ink is needed for the remainder.',
  'Why HSL is useful in practice:',
  'Because hue, saturation, and lightness are separate numbers, HSL makes it easy to build consistent palettes. Keep the hue fixed and change only lightness to create hover and pressed states for a button, or keep lightness fixed and rotate the hue to generate a set of tag colors that feel equally bright. Doing the same thing in HEX means guessing at six digits.',
  'A note on CMYK accuracy:',
  'The CMYK values shown here are a mathematical conversion, not a color-managed one. Real print output depends on the printer, paper, and ICC color profile, and bright screen colors such as saturated blues and greens often fall outside what CMYK inks can reproduce. Use these numbers as a starting point and ask your printer for a proof when exact color matters, for example on brand materials.',
  'The conversion happens instantly in your browser as you type or drag the picker, so you can explore colors freely without waiting for anything to load.',
];
