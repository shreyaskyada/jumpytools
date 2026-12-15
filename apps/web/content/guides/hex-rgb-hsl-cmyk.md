The same blue can be written as `#3B82F6`, `rgb(59, 130, 246)`, `hsl(217, 91%, 60%)` or `cmyk(76%, 47%, 0%, 4%)`. They are four descriptions of one color, each designed for a different job. HEX is compact for code, RGB matches how screens make light, HSL matches how people think about color, and CMYK matches how printers lay down ink.

This guide explains what each format means, how to convert between them by hand, and which one to use in CSS, design systems and print. To convert any color instantly, use the [Color Converter](/tools/color-converter). Every example value below is exactly what it produces.

## RGB: how screens make color

Every pixel on a screen is made of three tiny lights: **red, green and blue**. Mixing them at different brightness levels produces every color the screen can show. This is *additive* color: all three at full brightness make white, and all three off make black.

In the standard 8-bit model, each channel ranges from **0 to 255**:

| Color | RGB |
|---|---|
| Black | `rgb(0, 0, 0)` |
| White | `rgb(255, 255, 255)` |
| Pure green | `rgb(0, 255, 0)` |
| Medium grey | `rgb(128, 128, 128)` |
| Our example blue | `rgb(59, 130, 246)` |

That is 256 × 256 × 256 = **16,777,216** possible colors.

Modern CSS also accepts a space-separated syntax with an optional alpha (opacity) value after a slash:

```css
color: rgb(59 130 246);
background: rgb(59 130 246 / 50%);   /* 50% opacity */
```

## HEX: RGB in a compact form

A HEX code is **the same three RGB numbers, written in hexadecimal** (base 16) and joined together:

```
#3B82F6
 ││││└┴─ blue:  F6 = 15×16 + 6  = 246
 ││└┴─── green: 82 = 8×16 + 2   = 130
 └┴───── red:   3B = 3×16 + 11  = 59
```

Hexadecimal uses the digits 0–9 and then A–F for 10–15, so two hex digits cover 0–255 exactly. HEX is case-insensitive: `#3b82f6` and `#3B82F6` are identical.

**Shorthand:** when each pair is a repeated digit, CSS lets you write it with three digits. `#FFCC00` can be written `#FC0`, and `#FFF` is white.

**Alpha:** an optional fourth pair sets opacity. `#3B82F680` is our blue at 50% opacity (`80` in hex is 128, about half of 255).

**Converting HEX to RGB by hand:** split the code into pairs and convert each from base 16. To go back, convert each 0–255 number to two hex digits.

## HSL: how people think about color

RGB is precise but not intuitive. Can you tell what `rgb(59, 130, 246)` looks like, or how to make it slightly darker? HSL describes color in terms people use:

- **Hue (0–360°):** the position on the color wheel. 0° is red, 120° is green, 240° is blue, and 360° is red again.
- **Saturation (0–100%):** how intense the color is. 0% is grey, 100% is the most vivid version of the hue.
- **Lightness (0–100%):** 0% is always black, 100% is always white, and 50% is the "pure" color.

```
#3B82F6  =  hsl(217, 91%, 60%)
```

Hue 217° is a blue leaning slightly toward cyan, 91% saturation makes it vivid, and 60% lightness makes it a little lighter than the pure hue.

### Why designers like HSL

HSL makes systematic adjustments easy:

```css
--blue-500: hsl(217 91% 60%);
--blue-600: hsl(217 91% 50%);   /* same hue, darker */
--blue-100: hsl(217 91% 94%);   /* same hue, very light tint */
--blue-muted: hsl(217 30% 60%); /* same hue, less saturated */
```

Keep the hue and change the lightness to build a shade scale. Rotate the hue by 180° to find the complementary color, here `hsl(37, 91%, 60%)`, a warm orange.

### HSL's limitation

HSL lightness is not *perceived* lightness. `hsl(60, 100%, 50%)` (yellow) looks much brighter than `hsl(240, 100%, 50%)` (blue), although both have 50% "lightness". For palettes where every step must look evenly spaced, modern CSS offers **OKLCH**, a perceptually uniform model now supported in all major browsers:

```css
color: oklch(62% 0.19 260);
```

## CMYK: how printers make color

Printers work the opposite way from screens. They start with white paper and add **cyan, magenta, yellow and black (K for "key")** inks, each of which *absorbs* some light. This is *subtractive* color: more ink means darker.

```
#3B82F6  ≈  cmyk(76%, 47%, 0%, 4%)
```

Black ink exists because mixing cyan, magenta and yellow makes a muddy dark brown, not a true black, and wastes ink. Pure black is `cmyk(0%, 0%, 0%, 100%)`.

### The simple conversion formula

To convert RGB (scaled to 0–1) to CMYK:

```
K = 1 − max(R, G, B)
C = (1 − R − K) / (1 − K)
M = (1 − G − K) / (1 − K)
Y = (1 − B − K) / (1 − K)
```

For our blue, `R = 59/255 = 0.231`, `G = 0.510`, `B = 0.965`:

```
K = 1 − 0.965 = 0.035                      → 4%
C = (1 − 0.231 − 0.035) / 0.965 = 0.761    → 76%
M = (1 − 0.510 − 0.035) / 0.965 = 0.471    → 47%
Y = (1 − 0.965 − 0.035) / 0.965 = 0        → 0%
```

### Important caveat for print work

This formula is a mathematical approximation. Real printing depends on the specific inks, paper and press, which are described by **ICC color profiles** such as FOGRA39 or GRACoL. Two printers will reproduce the same CMYK numbers differently. Use converted values as a starting point, and for brand-critical print work ask your printer for their profile, or specify **Pantone spot colors**.

Also note that many bright screen colors, especially vivid blues, greens and oranges, are **out of gamut** for CMYK. They cannot be printed exactly and will look duller on paper.

## Converting RGB to HSL by hand

For the curious, here is the full calculation for `rgb(59, 130, 246)`:

1. Scale to 0–1: `R = 0.231, G = 0.510, B = 0.965`.
2. `max = 0.965`, `min = 0.231`, `d = max − min = 0.733`.
3. **Lightness** `L = (max + min) / 2 = 0.598` → **60%**.
4. **Saturation** `S = d / (1 − |2L − 1|) = 0.733 / 0.804 = 0.912` → **91%**.
5. **Hue**: because blue is the max, `H = 60 × ((R − G) / d + 4) = 60 × 3.619 = 217°`.

If red is the max, use `60 × ((G − B) / d mod 6)`, and if green is the max, use `60 × ((B − R) / d + 2)`.

## Which format should you use?

| Situation | Best format | Why |
|---|---|---|
| CSS for a single color | HEX | Short and universally recognised |
| CSS with transparency | `rgb()` with `/ alpha`, or 8-digit HEX | Readable opacity |
| Design tokens and theme scales | HSL or OKLCH | Easy, systematic shade generation |
| Generating colors in code | HSL (or OKLCH) | Change hue or lightness independently |
| Image processing, canvas, WebGL | RGB | Matches how pixels are stored |
| Print: brochures, business cards, packaging | CMYK (with the printer's profile) | Matches how ink is applied |
| Brand guidelines | All of them, plus Pantone | Different teams need different formats |

## Accessibility: check contrast, not just color

Whatever format you use, text must contrast enough with its background. The WCAG 2 guidelines require a contrast ratio of at least **4.5:1** for normal text and **3:1** for large text (about 24 px, or 19 px bold).

Lightness is the main driver of contrast, which is another reason HSL is useful: if a color fails, keep its hue and saturation and adjust its lightness until it passes. Our example blue (`#3B82F6`) on white has a contrast ratio of about 3.7:1. That is enough for large headings and buttons, but not for body text. Darkening it to `hsl(217, 91%, 45%)` brings it above 4.5:1.

## Summary

- **RGB** describes light from three channels (0–255). It is how screens work.
- **HEX** is RGB written in base 16. Each pair of digits is one channel.
- **HSL** describes hue, saturation and lightness. It is how people reason about color.
- **CMYK** describes ink. It is approximate without the printer's color profile.
- Use HEX or RGB in code, HSL or OKLCH for palettes, and CMYK only for print.

Paste a color in any of these formats into the [Color Converter](/tools/color-converter), or choose one with the visual picker, to get all four representations at once, ready to copy.
