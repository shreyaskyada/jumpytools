export type PaletteRole = 'background' | 'surface' | 'text' | 'accent' | 'highlight';

export interface PaletteColor {
  role: PaletteRole;
  /** Descriptive colour name, e.g. "Parchment". */
  name: string;
  hex: string;
}

export interface Aesthetic {
  id: string;
  name: string;
  tagline: string;
  description: string;
  mood: string[];
  fonts: { heading: string; body: string };
  /** Always five colours, one per role, in PALETTE_ROLES order. */
  colors: PaletteColor[];
}

export interface PaletteAdjustments {
  /** -100 (cooler, toward blue) to 100 (warmer, toward orange). */
  warmth: number;
  /** -30 to 30 percentage points of HSL lightness. */
  lightness: number;
  /** -50 to 50 percentage points of HSL saturation. */
  saturation: number;
}

export type ContrastRating = 'AAA' | 'AA' | 'AA Large' | 'Fail';

export interface ContrastCheck {
  id: string;
  label: string;
  foreground: string;
  background: string;
  ratio: number;
  rating: ContrastRating;
  /** Minimum ratio this pairing needs under WCAG 2.2. */
  required: number;
  passes: boolean;
}

export type ExportFormat = 'css' | 'tailwind' | 'scss' | 'json' | 'gradient';
