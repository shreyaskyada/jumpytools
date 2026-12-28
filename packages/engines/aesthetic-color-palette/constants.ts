import type { Aesthetic, ExportFormat, PaletteAdjustments, PaletteRole } from './types';

export const TOOL_METADATA = {
  title: 'Aesthetic Color Palette Generator',
  description:
    'Get curated color palettes for Dark Academia, Y2K, Cottagecore, Mob Wife and more — with hex codes, WCAG contrast checks, a live preview, palette blending and CSS/Tailwind export.',
  slug: 'aesthetic-color-palette',
  category: 'design-color',
  fullWidth: true,
};

export const PALETTE_ROLES: PaletteRole[] = ['background', 'surface', 'text', 'accent', 'highlight'];

export const ROLE_LABELS: Record<PaletteRole, string> = {
  background: 'Background',
  surface: 'Surface / cards',
  text: 'Text',
  accent: 'Accent',
  highlight: 'Highlight',
};

export const DEFAULT_ADJUSTMENTS: PaletteAdjustments = { warmth: 0, lightness: 0, saturation: 0 };
/** How far the second aesthetic tints the first one's neutrals when blending. */
export const BLEND_NEUTRAL_TINT = 0.2;

export const ADJUSTMENT_LIMITS = { warmth: 100, lightness: 30, saturation: 50 } as const;

const c = (role: PaletteRole, name: string, hex: string) => ({ role, name, hex });

export const AESTHETICS: Aesthetic[] = [
  {
    id: 'dark-academia',
    name: 'Dark Academia',
    tagline: 'Old libraries, candlelight and leather-bound books',
    description: 'Deep browns and near-blacks with parchment text and antique brass, inspired by old universities, classic literature and autumn evenings.',
    mood: ['Scholarly', 'Moody', 'Timeless'],
    fonts: { heading: 'Cormorant Garamond', body: 'EB Garamond' },
    colors: [c('background', 'Ink', '#1C1814'), c('surface', 'Walnut', '#2E2620'), c('text', 'Parchment', '#E9DFCC'), c('accent', 'Antique Brass', '#B08D57'), c('highlight', 'Oxblood', '#7A2E2E')],
  },
  {
    id: 'y2k',
    name: 'Y2K',
    tagline: 'Glossy chrome, butterfly clips and flip phones',
    description: 'Lilac and chrome with electric fuchsia and cyber blue — the optimistic, glossy digital look of the late 1990s and early 2000s.',
    mood: ['Playful', 'Futuristic', 'Glossy'],
    fonts: { heading: 'Rubik', body: 'Inter' },
    colors: [c('background', 'Lilac Mist', '#F5F0FF'), c('surface', 'Chrome White', '#FFFFFF'), c('text', 'Midnight Grape', '#2A1B4A'), c('accent', 'Electric Fuchsia', '#A21CAF'), c('highlight', 'Cyber Blue', '#38BDF8')],
  },
  {
    id: 'brat-green',
    name: 'Brat Green',
    tagline: 'Loud lime, lowercase type, zero polish',
    description: 'The acid-lime, deliberately low-fi look popularised by a 2024 pop album cover: flat lime backgrounds, black text and nothing else.',
    mood: ['Bold', 'Unbothered', 'Viral'],
    fonts: { heading: 'Arial Narrow (or Archivo Narrow)', body: 'Arial' },
    colors: [c('background', 'Brat Lime', '#8ACE00'), c('surface', 'Soft Lime', '#B5E550'), c('text', 'Club Black', '#111111'), c('accent', 'Asphalt', '#2B2B2B'), c('highlight', 'Flash White', '#FFFFFF')],
  },
  {
    id: 'cottagecore',
    name: 'Cottagecore',
    tagline: 'Wildflowers, sourdough and slow mornings',
    description: 'Warm cream, sage and dusty rose inspired by countryside cottages, gardens and handmade things.',
    mood: ['Cozy', 'Natural', 'Gentle'],
    fonts: { heading: 'Playfair Display', body: 'Lora' },
    colors: [c('background', 'Fresh Cream', '#F6F1E3'), c('surface', 'Linen', '#FFFDF7'), c('text', 'Bark', '#3E3A2F'), c('accent', 'Sage', '#52693F'), c('highlight', 'Dusty Rose', '#E8B4B8')],
  },
  {
    id: 'aura',
    name: 'Aura',
    tagline: 'Soft glows and blurred pastel gradients',
    description: 'Dreamy violet and pink built for blurred “aura” gradients, spiritual-wellness branding and soft social posts.',
    mood: ['Dreamy', 'Calm', 'Ethereal'],
    fonts: { heading: 'Fraunces', body: 'DM Sans' },
    colors: [c('background', 'Moon Glow', '#FDF6FF'), c('surface', 'Cloud', '#FFFFFF'), c('text', 'Night Violet', '#2D1F3D'), c('accent', 'Aura Violet', '#8B4FD8'), c('highlight', 'Blush Glow', '#F9A8D4')],
  },
  {
    id: 'mob-wife',
    name: 'Mob Wife',
    tagline: 'Fur coats, gold jewelry and red lipstick',
    description: 'Dramatic black and espresso with gold and lipstick red — maximalist glamour that is the opposite of “quiet luxury”.',
    mood: ['Glamorous', 'Dramatic', 'Confident'],
    fonts: { heading: 'Bodoni Moda', body: 'Montserrat' },
    colors: [c('background', 'Noir', '#0E0B0A'), c('surface', 'Espresso Fur', '#2A1F1B'), c('text', 'Champagne', '#F5E6D3'), c('accent', 'Gold Chain', '#C9A227'), c('highlight', 'Lipstick Red', '#B3203A')],
  },
  {
    id: 'retro-70s',
    name: 'Retro 70s',
    tagline: 'Sunburst stripes, shag carpet and vinyl',
    description: 'Burnt orange, mustard and chocolate brown on warm cream, straight out of 1970s posters and record sleeves.',
    mood: ['Warm', 'Groovy', 'Nostalgic'],
    fonts: { heading: 'Cooper (or Fraunces Black)', body: 'Work Sans' },
    colors: [c('background', 'Vintage Cream', '#FFF4E0'), c('surface', 'Peach Shag', '#FBE3C0'), c('text', 'Chocolate', '#3B2416'), c('accent', 'Burnt Orange', '#AD4A1B'), c('highlight', 'Mustard', '#E0A526')],
  },
  {
    id: 'coquette',
    name: 'Coquette',
    tagline: 'Ribbons, bows, lace and ballet flats',
    description: 'Soft blush, rose and berry tones inspired by bows, lace and vintage-feminine fashion.',
    mood: ['Romantic', 'Delicate', 'Sweet'],
    fonts: { heading: 'Italiana', body: 'Quicksand' },
    colors: [c('background', 'Blush Satin', '#FFF5F7'), c('surface', 'Lace', '#FFFFFF'), c('text', 'Berry Ink', '#4A2C35'), c('accent', 'Rose', '#B33A62'), c('highlight', 'Ribbon Pink', '#F7C6D0')],
  },
  {
    id: 'clean-girl',
    name: 'Clean Girl',
    tagline: 'Slick buns, linen and an iced latte',
    description: 'Minimal neutrals — oat, latte and soft white — for a polished, effortless, skincare-ad look.',
    mood: ['Minimal', 'Polished', 'Fresh'],
    fonts: { heading: 'Manrope', body: 'Inter' },
    colors: [c('background', 'Oat Milk', '#F7F3EE'), c('surface', 'Soft White', '#FFFFFF'), c('text', 'Espresso', '#2F2A26'), c('accent', 'Latte', '#8C6249'), c('highlight', 'Sand', '#E7D7C9')],
  },
  {
    id: 'cyberpunk',
    name: 'Cyberpunk',
    tagline: 'Neon signs, rain and night cities',
    description: 'Near-black blues with neon cyan and hot magenta — high-tech, high-contrast and built for dark mode.',
    mood: ['Electric', 'Edgy', 'Nocturnal'],
    fonts: { heading: 'Orbitron', body: 'JetBrains Mono' },
    colors: [c('background', 'Night City', '#0B0A1A'), c('surface', 'Deep Grid', '#1A1833'), c('text', 'Ice', '#E6F1FF'), c('accent', 'Neon Cyan', '#00F0FF'), c('highlight', 'Hot Magenta', '#FF2E97')],
  },
  {
    id: 'coastal-grandmother',
    name: 'Coastal Grandmother',
    tagline: 'Linen shirts, hydrangeas and ocean breezes',
    description: 'Crisp white, navy and soft sea blues inspired by seaside homes, striped linen and relaxed elegance.',
    mood: ['Breezy', 'Elegant', 'Relaxed'],
    fonts: { heading: 'Libre Caslon Text', body: 'Source Sans 3' },
    colors: [c('background', 'Sea Salt', '#F8F6F1'), c('surface', 'Linen White', '#FFFFFF'), c('text', 'Harbor Navy', '#1F3A5F'), c('accent', 'Hydrangea Blue', '#3E6E8E'), c('highlight', 'Sea Mist', '#C9D8E4')],
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave',
    tagline: 'Sunset grids, marble statues and synths',
    description: 'Deep purple with pink and aqua neon, inspired by 80s and 90s computer graphics and retro internet art.',
    mood: ['Surreal', 'Nostalgic', 'Neon'],
    fonts: { heading: 'Monoton (or VT323)', body: 'Space Grotesk' },
    colors: [c('background', 'Synth Purple', '#1B1036'), c('surface', 'Grid Violet', '#2D1B5A'), c('text', 'Pearl', '#FDF2FF'), c('accent', 'Sunset Pink', '#FF71CE'), c('highlight', 'Aqua Neon', '#01CDFE')],
  },
];

export const EXPORT_FORMATS: { id: ExportFormat; label: string }[] = [
  { id: 'css', label: 'CSS variables' },
  { id: 'tailwind', label: 'Tailwind v4' },
  { id: 'scss', label: 'SCSS' },
  { id: 'json', label: 'JSON' },
  { id: 'gradient', label: 'Gradient' },
];

export const TOOL_FAQS = [
  {
    question: 'What is an aesthetic color palette?',
    answer:
      'An aesthetic palette is a small set of colours that captures a recognisable visual style or “vibe”, such as Dark Academia, Cottagecore or Y2K. Each palette here has five colours with defined jobs — background, surface (cards), text, accent and highlight — so you can use it directly for a website, a brand kit, an Instagram grid or a presentation, rather than just looking at swatches.',
  },
  {
    question: 'Are these palettes accessible?',
    answer:
      'Every built-in palette is checked against WCAG 2.2 contrast requirements: body text must reach 4.5:1 against the background and cards, the accent must reach 3:1 against the background (the minimum for buttons and icons), and button labels must reach 4.5:1 on the accent. All twelve presets pass. When you blend palettes or move the sliders, the checks update live, and the “Fix contrast” button adjusts only the lightness of the text and accent until they pass, so the colours keep their character.',
  },
  {
    question: 'How does the vibe blender work?',
    answer:
      'Choose a second aesthetic to blend with the first. The accent and highlight colours are mixed by the blend slider, while the background, surface and text keep the first palette’s light or dark structure and are only tinted toward the second. Mixing every colour 50/50 would turn a dark palette and a light one into muddy grey, so this approach keeps the result usable.',
  },
  {
    question: 'What do the warmth, lightness and saturation sliders do?',
    answer:
      'They adjust the whole palette at once in HSL colour space. Warmth pulls every hue part of the way toward orange (warmer) or blue (cooler), lightness raises or lowers HSL lightness, and saturation makes the colours more vivid or more muted. Neutral greys are left alone by the warmth slider so whites stay white.',
  },
  {
    question: 'How do I use the palette in my code or design tool?',
    answer:
      'Choose an export format — CSS custom properties, a Tailwind CSS v4 @theme block, SCSS variables, JSON or a ready-made CSS gradient — and copy it. For Figma, Canva or Procreate, copy individual hex codes from the swatches. The suggested heading and body fonts are free Google Fonts (or common alternatives) that match each aesthetic.',
  },
  {
    question: 'Can I use these colours commercially?',
    answer:
      'Yes. Colours and hex codes cannot be owned, and the palettes are free to use in personal and commercial projects without attribution. The aesthetic names describe popular styles; they are not brands.',
  },
];

export const TOOL_ABOUT = [
  'Pinterest boards and TikTok edits are full of aesthetic colour palettes, but most of them are just five swatches in a row. They don’t tell you which colour should be the background, whether text will actually be readable on it, or how to get the colours into your website or design file. This generator starts from twelve curated aesthetics — Dark Academia, Y2K, Brat Green, Cottagecore, Aura, Mob Wife, Retro 70s, Coquette, Clean Girl, Cyberpunk, Coastal Grandmother and Vaporwave — and turns each one into a working colour system you can use immediately.',
  'Five colours, five jobs:',
  'Every palette assigns a role to each colour: a background, a surface for cards and panels, a text colour, an accent for buttons and links, and a highlight for decoration. The live preview applies those roles to a sample profile card, post and button, so you see the vibe in context instead of guessing. Each aesthetic also comes with a short description of where the style comes from, three mood words and a suggested heading and body font pairing.',
  'Built-in accessibility checks:',
  'The tool calculates WCAG 2.2 contrast ratios for the pairings that matter in real interfaces: text on the background, text on cards, the accent on the background, and a button label on the accent. Contrast ratio compares the relative luminance of two colours on a scale from 1:1 (identical) to 21:1 (black on white); normal text needs at least 4.5:1, and user-interface elements like buttons need 3:1. All of the preset palettes pass. If a blend or slider change breaks a check, one click on “Fix contrast” nudges only the lightness of the text and accent — keeping their hue and saturation — until every check passes.',
  'Make it your own:',
  'Use the warmth, lightness and saturation sliders to shift a whole palette at once, or open the vibe blender to combine two aesthetics, such as Dark Academia × Cottagecore or Y2K × Cyberpunk. When you are happy, export the result as CSS custom properties, a Tailwind CSS v4 theme, SCSS variables, JSON or a CSS gradient. The colour maths reuses the same conversion engine as the Jumpytools Color Converter and runs entirely in your browser.',
];

// Practical content rendered by the web ToolLayout. Example outputs were produced by this engine.
export const TOOL_GUIDE = {
  steps: [
    'Pick an aesthetic from the grid, or press “Surprise me”.',
    'Check the live preview and the contrast checks below the swatches.',
    'Optional: adjust warmth, lightness and saturation, or choose a second aesthetic in the vibe blender.',
    'If any contrast check fails, click “Fix contrast”.',
    'Choose an export format and copy the code, or click a swatch to copy a single hex code.',
  ],
  examples: [
    {
      title: 'Dark Academia as CSS variables',
      input: 'Aesthetic: Dark Academia, export: CSS variables',
      output: ':root {\n  --dark-academia-background: #1C1814;\n  --dark-academia-surface: #2E2620;\n  --dark-academia-text: #E9DFCC;\n  --dark-academia-accent: #B08D57;\n  --dark-academia-highlight: #7A2E2E;\n}',
      explanation: 'Parchment text on the ink background has a contrast ratio of 13.35:1, comfortably above the 7:1 AAA level.',
    },
    {
      title: 'Fixing a blended palette',
      input: 'Dark Academia × Y2K, 50% blend',
      output: 'Before: text on cards 4.01:1 ✗, accent 2.00:1 ✗\nAfter “Fix contrast”: text on cards 4.58:1 ✓, accent 4.50:1 ✓',
      explanation: 'The fix only lightens the text and accent; hue and saturation stay the same.',
    },
  ],
  pitfalls: [
    {
      problem: 'Light accent colours fail the button-label check',
      fix: 'Pastel accents rarely support white labels. Use the dark text colour as the label (the preview picks the more readable one automatically) or lower the accent lightness.',
    },
    {
      problem: 'The palette looks different in print',
      fix: 'These are screen (sRGB) colours. Convert them with the Color Converter to CMYK and ask your printer for a proof.',
    },
    {
      problem: 'Highlight colour used for text',
      fix: 'The highlight is meant for decoration (borders, stickers, gradients). It is not contrast-checked for body text, so avoid using it for paragraphs.',
    },
  ],
};
