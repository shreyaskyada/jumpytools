An "aesthetic" color palette is shorthand for a mood: Dark Academia's candlelit browns, Y2K's glossy lilac and chrome, Cottagecore's cream and sage. Pinterest and TikTok are full of these palettes, usually as five swatches in a row. They look good on a mood board, but they fall apart when you try to build something with them. Which color is the background? Can you put text on it? Does the pink button still have readable text?

This guide shows how to turn an aesthetic into a working color system: give each color a job, check contrast properly, and adjust or combine palettes without losing the vibe. To follow along, open the [Aesthetic Color Palette Generator](/tools/aesthetic-color-palette). All contrast ratios below were calculated with it.

## Step 1: give every color a job

A usable palette is a set of **roles**, not a row of swatches. Five roles cover most websites, social graphics and presentations:

| Role | Used for | Typical share of the design |
|---|---|---|
| **Background** | The page or canvas | Largest area |
| **Surface** | Cards, panels, post backgrounds | Large |
| **Text** | Body copy and headings | Everywhere, but thin |
| **Accent** | Buttons, links, icons, key highlights | Small |
| **Highlight** | Decoration: borders, stickers, gradients | Very small |

This follows the old interior-design **60-30-10 rule**: about 60% of the space is a dominant color (background and surface), 30% is a secondary color, and 10% is a bold accent. The accent works *because* it is rare. A Mob Wife palette with gold everywhere stops looking glamorous and starts looking like a casino.

The roles also decide which colors have to work together. Text must be readable on the background and the surface. The accent must stand out from the background. A button label must be readable on the accent. Highlights are decorative and should never carry body text.

## Step 2: check contrast, not vibes

Color contrast is measured as a ratio between the **relative luminance** of two colors, from 1:1 (identical) to 21:1 (black on white). Relative luminance is the perceived brightness of a color. Green contributes most of it, red less, and blue very little. That is why pure yellow looks much brighter than pure blue at the same "lightness".

The Web Content Accessibility Guidelines (WCAG 2.2) set minimum ratios that are now the standard for accessible design:

| Content | Minimum (level AA) | Enhanced (level AAA) |
|---|---|---|
| Body text | 4.5:1 | 7:1 |
| Large text (about 24px, or 19px bold) | 3:1 | 4.5:1 |
| Buttons, icons, input borders | 3:1 | — |

These thresholds aren't only for people with low vision. Phone screens in sunlight, cheap monitors and tired eyes all lower effective contrast. Text that passes 4.5:1 stays readable in far more situations.

### Real examples

- **Dark Academia:** parchment text `#E9DFCC` on ink `#1C1814` reaches **13.35:1**, well above AAA. Dark palettes with pale text usually pass easily.
- **Y2K:** a classic hot pink like `#FF4FD8` on a lilac background `#F5F0FF` reaches only **2.55:1**. It fails even the 3:1 minimum for a button. The generator's Y2K palette uses a deeper fuchsia, `#A21CAF`, which reaches **5.66:1** and keeps the playful look. White label text on it reaches 6.32:1.
- **Brat Green:** white text on lime `#8ACE00` is just **1.92:1**, but near-black `#111111` on the same lime reaches **9.81:1**. Black text is part of the look anyway.
- **Cottagecore:** dusty rose `#E8B4B8` on cream reaches only **1.6:1**. That is why rose is the *highlight* in the palette, not the text or accent color. The sage accent `#52693F` reaches 5.39:1.

The lesson: in light palettes, accents usually need to be one or two steps darker than the swatch you saw on Pinterest. In dark palettes, check that the accent stays bright enough to stand out.

The generator runs four checks on every palette: text on background, text on cards, accent on background, and button label on accent. The label check automatically uses whichever of the palette's text or background colors reads better on the accent.

## Step 3: fix contrast without losing the look

When a pairing fails, the instinct is to swap in black or white. That works, but it drains the personality out of a palette. A better approach is to change **only the lightness** and keep the hue and saturation. A darker sage is still sage, and a deeper rose is still rose.

That is what the generator's **Fix contrast** button does. It converts the failing color to HSL and moves its lightness away from the background, one percentage point at a time, until the pair reaches the required ratio. It also checks that fixing a button label doesn't break the accent's contrast against the background. You can do the same by hand with the [Color Converter](/tools/color-converter): convert to HSL, lower or raise the L value, and re-check.

## Step 4: adjust the whole palette at once

Sometimes a palette is almost right but feels too cold, too dark or too loud. Instead of editing five colors by hand, shift them together:

- **Warmth** pulls every hue part of the way toward orange (warmer) or blue (cooler). Pure greys are left alone so whites stay white. Applying +60 warmth to Dark Academia turns the oxblood highlight from `#7A2E2E` to a rustier `#7A3C2E`, while the near-black background barely changes.
- **Lightness** raises or lowers every color's HSL lightness. It is a quick way to make a "dim" version of a light palette, but it changes contrast, so watch the checks.
- **Saturation** makes the whole palette more vivid or more muted. Muting by 20–30 points is a classic way to get a vintage or film look.

Because the adjustments are applied in HSL, the relationships between colors stay the same. A palette that was coherent stays coherent.

## Step 5: blend two aesthetics

Trends rarely stay pure. "Dark Academia but make it Cottagecore" or "Y2K meets Cyberpunk" are common requests. The obvious approach is to mix each pair of colors 50/50, but that usually goes wrong: blend a dark background with a light one and you get mid-grey, and grey text on a grey background fails every contrast check.

The generator's **vibe blender** keeps the *structure* of the first aesthetic and borrows the *personality* of the second:

- Background, surface and text are only **tinted** 20% toward the second palette, so a dark palette stays dark and a light one stays light.
- Accent and highlight are mixed by the blend slider, because they carry most of a palette's character.

For example, Cottagecore blended with Retro 70s gives a cream `#F8F2E2` background, a caramel accent `#805A2D` and a peachy highlight `#E4AD6F`. Every contrast check passes (text on background 10.68:1, accent 5.5:1). Some blends, especially a dark palette with a light one, will still fail a check. **Fix contrast** resolves every combination of the twelve presets.

## Step 6: export it properly

A palette is only useful once it is in your tools. Named roles make exports readable:

```css
/* Tailwind CSS v4 */
@theme {
  --color-cottagecore-background: #F6F1E3;
  --color-cottagecore-surface: #FFFDF7;
  --color-cottagecore-text: #3E3A2F;
  --color-cottagecore-accent: #52693F;
  --color-cottagecore-highlight: #E8B4B8;
}
```

With Tailwind v4, those variables immediately become utilities such as `bg-cottagecore-background` and `text-cottagecore-accent`. Plain CSS custom properties, SCSS variables and JSON work the same way. Naming colors by role (`--accent`) instead of by appearance (`--sage`) means you can switch the whole site to a different aesthetic later by changing five values.

For design tools like Figma, Canva or Procreate, copy individual hex codes and save them as named styles using the same role names.

## Fonts finish the aesthetic

Color does most of the work, but type completes it. Each palette in the generator suggests a pairing of free fonts. Dark Academia uses Cormorant Garamond with EB Garamond, Cyberpunk uses Orbitron with JetBrains Mono, and Clean Girl uses Manrope with Inter. A serif heading on a Cyberpunk palette, or a pixel font on Coastal Grandmother, breaks the mood faster than any color choice.

## Quick checklist

- Every color has a role. Highlights never carry text.
- Text passes 4.5:1 on both the background and the cards.
- The accent passes 3:1 against the background.
- Button labels pass 4.5:1 on the accent.
- Accents cover about 10% of the design, not 50%.
- Colors are exported by role name, not appearance.

Start with a preset in the [Aesthetic Color Palette Generator](/tools/aesthetic-color-palette), make it yours with the sliders or the blender, and export it with the contrast checks passing. To understand the color formats behind the hex codes, read [HEX vs RGB vs HSL vs CMYK](/guides/hex-rgb-hsl-cmyk).
