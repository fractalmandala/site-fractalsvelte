---
title: "OKLCH for working designers: color math, gamut, and contrast you can actually reason about"
dek: "Colour arithmetic in one small module, two gamut strategies and a contrast table that shows where a shipped theme falls short."
kind: Guide
projects: themepacks, oklch-lab, presetui, fractal-zed-themes
status: themepacks - published (v0.1.0); oklch-lab - VS Code extension, v0.1.0 in its README; presetui - stale; fractal-zed-themes - extension pack, covered in the next guide
date: 2026-10-21
---

# OKLCH for working designers: color math, gamut, and contrast you can actually reason about

Fractalstyler's light mode sets its muted text to `#aaacaf` on a white page. Ran through the contrast function in `themepacks/src/lib/color-utils.ts`, the pair comes out at 2.28:1. Muted text on the `--bg-surface` tone beside it, `#F4F3EE`, comes out at 2.05:1. WCAG 2.1 asks for 4.5:1 for body text and 3:1 for large text, so both fail by a distance. The number took a few lines of Node to produce and no design tool at all.

That is the problem this guide addresses. A colour chosen by eye in hex has no structure a developer can reason about: you cannot say what "a little lighter" means, whether two hues carry the same weight, or whether a pair will pass an audit. OKLCH gives the colour three axes that behave as their names suggest, and a small amount of arithmetic then answers all three questions. The guide builds that arithmetic from the `themepacks` engine, shows where the engine stops, and fixes the gap with the gamut mapper from `oklch-lab`. The worked example throughout is the shipped Fractalstyler token set and the theme registry that feeds it.

## The result first: a contrast table for the shipped tokens

Every ratio below was computed with `getRelativeLuminance` and the WCAG 2.1 formula against the hex values in `packages/fractalstyler/src/lib/styles/_00_tokens.sass`, as it stood on 21 October 2026. These are calculated figures, not browser measurements, and they hold for the stated foreground and background pairs only.

| Text token | Light on `--bg` | Light on `--bg-surface` | Dark on `--bg` | Dark on `--bg-surface` |
| --- | --- | --- | --- | --- |
| `--text-primary` | 17.03 | 15.33 | 17.03 | 15.46 |
| `--text-secondary` | 3.90 | 3.51 | 6.97 | 6.33 |
| `--text-muted` | 2.28 | 2.05 | 3.15 | 2.86 |

Primary text passes with room to spare in both modes. Secondary text passes in dark mode and fails the 4.5:1 bar in light mode. Muted text fails the 4.5:1 bar everywhere, and falls under 3:1 on three of its four pairs. The tokens are documented as the "prime 3" text colours, and two of the three need work before the system can claim AA for body copy. The rest of the guide is about making that kind of finding routine.

## sRGB is a transfer function

A hex code stores gamma-encoded channel values. The brightness the display emits is a curve of those values, and `color-utils.ts` carries the curve in two small functions:

```ts
function srgbToLinear(c: number): number {
	return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}
```

The function maps an encoded channel in 0 to 1 onto linear light. Every serious colour operation starts here, because averaging two encoded values gives the wrong mix and weighting them for luminance gives the wrong brightness. `linearToSrgb` is the inverse, and the pair proves that the engine does its arithmetic in linear light and converts only at the edges.

## OKLab: the matrices

OKLab is a perceptual colour space published by Björn Ottosson in [A perceptual color space for image processing](https://bottosson.github.io/posts/oklab/). The engine's `rgbToOklab` is his construction in three steps: linear sRGB multiplied by a 3x3 matrix into an LMS cone response, a cube root on each of the three components, and a second 3x3 matrix into lightness `L` and two opponent axes `a` and `b`.

```ts
const l_ = Math.cbrt(l);
const m_ = Math.cbrt(m);
const s_ = Math.cbrt(s);

return {
	L: 0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
	a: 1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
	b: 0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_
};
```

Read the cube roots first. They are the nonlinearity that makes equal steps in `L` look like equal steps in brightness, and `oklabToRgb` undoes them by cubing (`l_ * l_ * l_`). The coefficients are Ottosson's published values; the engine adds nothing to them, and a reimplementation should copy the constants from his post and run a round-trip test before trusting any digit.

## OKLCH: the polar form a designer edits

`a` and `b` are Cartesian and hard to steer by hand. OKLCH rewrites them as chroma `C = sqrt(a² + b²)` and hue `h = atan2(b, a)` in degrees, with `L` unchanged:

```ts
export function oklabToOklch(lab: OKLab): OKLCH {
	const c = Math.sqrt(lab.a * lab.a + lab.b * lab.b);
	let h = (Math.atan2(lab.b, lab.a) * 180) / Math.PI;
	if (h < 0) h += 360;
	// ...
}
```

The omitted lines force `c` and `h` to 0 when chroma falls under `1e-6`, because a neutral grey has no meaningful hue and floating-point noise would otherwise report an arbitrary one. `oklch-lab` makes the same call with a larger cut-off, `ACHROMATIC = 4e-4`. Choose the threshold deliberately: too small and greys wobble in hue, too large and very pale tints lose theirs.

Two things then become possible. Holding `h` and `C` fixed while stepping `L` produces a ramp of one hue at evenly spaced brightness, which is how a theme's dark and light modes can share an accent. And holding `L` fixed while rotating `h` produces colours of equal weight, which HSL cannot do.

The second claim is measurable. I swept hue in 5-degree steps and recorded contrast against white. At HSL lightness 50% and full saturation, contrast ranges from 1.07:1 (yellow) to 8.59:1 (blue). At OKLCH `L = 0.55` and `C = 0.12`, with out-of-gamut values mapped into sRGB, the range is 4.42:1 (hue 185) to 5.20:1 (hue 350). A fixed OKLCH lightness is therefore close to a fixed contrast, although not equal to one: the 0.78:1 spread shows that a pair near the 4.5 bar still needs the real check. At `L = 0.62` the same sweep gave 3.37:1 to 3.89:1.

As a calibration point, a neutral grey stops clearing 4.5:1 on white at `L = 0.57`: the first failing neutral in a 0.005-step search is `#777777` at 4.48:1. Remembering "neutral text on white needs `L` below 0.57" is more useful than any rule about hex digits.

## Parsing and printing without losing the colour

`color-utils.ts` accepts hex in 3, 4, 6 and 8 digits, `rgb()` and `oklch()` strings, and writes `oklch()` back with `formatOklch`: lightness as a percentage trimmed of trailing zeros, chroma to four decimals, hue to two. `normalizeColor` ties the pieces into one hydrator that takes any of the three input forms and returns a `FractalColor` with `hex`, `oklch`, `rgb` and a `contrast` object.

Precision on output decides whether the conversion round-trips. I took every fifth value in each channel, 140,608 colours in all, converted each hex to its OKLCH string and back, and compared. In that sample 129 colours, 0.09%, came back with a different hex. A designer will never see a one-step difference in blue, but a build that diffs generated files will see it as churn. `oklch-lab` solves the problem at the source: its README states that OKLCH is printed with five decimals on lightness and chroma, "the smallest precision that guarantees" a lossless round trip, tested on 140,000 colours. I have not re-run that test here; it needs the extension's own build, and the number is the extension's claim.

## Gamut: clip versus map

Not every OKLCH triple has an sRGB colour. `oklch(0.7 0.3 150)` asks for a green that sRGB cannot display, and a conversion routine must decide what to return. The `themepacks` engine clips: `oklabToRgb` computes linear channels, converts them to sRGB and runs each through `clamp(..., 0, 1)`. Per-channel clipping is cheap and it moves the hue, because the three channels do not clip by equal amounts.

`oklch-lab` implements the CSS Color 4 gamut-mapping algorithm instead (the [specification section](https://www.w3.org/TR/css-color-4/#gamut-mapping) is the reference). `toSrgbMapped` first checks whether the colour is already in gamut. If not, it clips, measures the OKLab distance between clipped and original, and accepts the clip only if that distance is under a just-noticeable difference of 0.02. Otherwise it bisects chroma at constant lightness and hue until the clipped result lands inside that tolerance.

I ran both on four out-of-gamut inputs and converted each result back to OKLCH to see what happened to hue. Lightness, chroma and hue below are the values read back from the sRGB result.

| Input `L C h` | Clip result | Clip, read back | Mapped result | Mapped, read back |
| --- | --- | --- | --- | --- |
| 0.7 0.3 150 | `#00cb00` | 0.730 0.248 142.5 | `#00c248` | 0.709 0.210 147.1 |
| 0.6 0.3 260 | `#0066ff` | 0.563 0.241 260.8 | `#0673ff` | 0.589 0.225 259.0 |
| 0.9 0.25 200 | `#00ffff` | 0.905 0.155 194.8 | `#00feff` | 0.903 0.154 195.3 |
| 0.5 0.3 20 | `#dc0000` | 0.562 0.230 29.2 | `#c10028` | 0.512 0.206 22.6 |

The first row asked for hue 150 and clipping delivered 142.5, a drift of 7.5 degrees, with lightness raised from 0.70 to 0.73. The fourth row asked for hue 20 and clipping delivered 29.2, a 9.2 degree drift toward orange, with lightness raised from 0.50 to 0.56. Mapping holds both within about 3 degrees of hue and 0.012 of lightness. In the third row clip and map agree to within one step per channel (`#00ffff` against `#00feff`), so the cheaper method suffices there, and in the second both hold the hue within a degree (260.8 and 259.0 against a target of 260). For a theme generator that mints accents from a lightness and hue, the first and last rows are the ones that matter, since a "red at hue 20" that renders as an orange-red breaks the palette's logic.

## Contrast: the formula and its rounding

`getRelativeLuminance` weights the three linear channels with 0.2126, 0.7152 and 0.0722, and `getContrastRatio` is `(lighter + 0.05) / (darker + 0.05)`. That is the WCAG 2.1 definition from [Success Criterion 1.4.3](https://www.w3.org/TR/WCAG21/#contrast-minimum), and the implementation matches it.

One line deserves attention. `getContrastRatio` ends with `Math.round(ratio * 100) / 100`, so every stored ratio is rounded to two decimals, and the `ContrastRatio` object attached to each colour holds only the ratio against pure white and against pure black. The rounding changes verdicts. Searching all 16.7 million 8-bit colours, I found `#0078d7` at a true ratio of 4.49886 against white, which the function stores as 4.5. A threshold check of `>= 4.5` passes it. The criterion states its thresholds without a rounding allowance, and a strict reading treats 4.4989 as below 4.5 (my reading, not a ruling). The stored value should keep full precision and be rounded for display only. The fix is two lines, and until it lands, compare against the unrounded luminance values.

Pairs matter too. A `contrast.white` value tells you whether a colour can carry white text, never whether it passes against your page background. The table at the top of this guide was computed pairwise, with a helper written for the purpose.

## The theme registry as a worked example

`themepacks` v0.1.0 exposes nine theme sets through `ALL_THEME_SETS` in `canonical/index.ts`. Counting the arrays on 21 October 2026 gives 503 themes:

| Set | System | Group | Themes |
| --- | --- | --- | --- |
| `themesBase16` | base16 | ide | 338 |
| `themesVecta` | vecta | styler | 76 |
| `themesFracta` | fracta | swatch | 38 |
| `themesColourways` | colourways | swatch | 16 |
| `themePlates` | themeplates | swatch | 16 |
| `themesIndes` | indes | swatch | 14 |
| `themesTailwind` | tailwind | swatch | 3 |
| `themesUno` | uno | swatch | 1 |
| `themesArtista` | artisan | swatch | 1 |

The converters in `src/lib/generator/converters/` parse upstream sources into one `FractalTheme` shape: [Base16](https://github.com/chriskempson/base16) YAML schemes (the Base16 specification is Chris Kempson's), WebAwesome and Tailwind lightness ramps, and [Open Color](https://github.com/yeun/open-color) scales by Heeyeun Jeong, along with the project's own Fracta, Vecta, artisan, colourway and Indic sets. Each colour passes through `normalizeColor`, so every entry carries hex, OKLCH, RGB and contrast regardless of its origin. The three-output generator (`.json`, `.ts`, `.md`) writes the canonical files.

Only the `styler` group is selectable as a live theme. `ThemeState` filters `getForStylerThemes()`, which today means the 76 Vecta themes, and `apply` writes `data-theme`, `data-mode`, `data-theme-id`, `data-theme-family` and `data-theme-system` onto `<html>` and sets `colorScheme`. Fractalstyler's colour tokens need `data-mode` on that element, and `apply` sets it. `ThemeScript.svelte` injects an anti-flicker script into `<head>` so the stored theme lands before first paint.

The `FractalTokens` interface in `types.ts` lists 32 token keys, from `bg` to `warning-hover`, which is the contract a styler theme has to satisfy. A theme can pass the type check and still ship a muted text colour at 2.05:1, which the type system cannot see.

Every styler theme carries its 32 colours by token name, so the registry can be audited with one loop over `getForStylerThemes()` and the pairwise helper below. I ran that audit for `text-primary`, `text-secondary` and `text-muted` against `bg` in all 76 themes (38 light, 38 dark). Primary passes everywhere, with a minimum of 7.22:1. Secondary passes everywhere, with a minimum of 4.69:1. Muted fails 4.5:1 in 75 of 76 themes and falls under 3:1 in none, with a minimum of 3.03:1. The registry themes are better calibrated than the Sass default: the shipped light-mode secondary of 3.90:1 would sit below every one of them. The shipped tokens and the registry come from different files, and nothing checks the first against the second.

## The checker

The helper below is written against the real exports of `color-utils.ts`. It keeps full precision, which the stored `contrast` object does not.

```ts
import { parseHex, getRelativeLuminance } from './color-utils.ts';

export function pairRatio(fg: string, bg: string): number {
	const a = getRelativeLuminance(parseHex(fg)!);
	const b = getRelativeLuminance(parseHex(bg)!);
	return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
```

The function recomputes the ratio from luminance and returns it unrounded. Called on `#0078d7` against `#ffffff` it returns 4.4989, the value `getContrastRatio` hides. The non-null assertions assume six-digit hex input; `parseHex` returns `null` for anything else, so a production version should handle that branch. To audit a registry, loop over themes, read each colour by `name`, and collect every pair under its threshold.

## Workflow: from a brief to a checked token

1. Pick the hue and the chroma the brand needs, and fix lightness to the role. For body text on a light page, start below `L = 0.57` for neutrals and verify the exact pair.
2. Convert with a gamut-mapping tool. Use the OKLCH Lab sidebar in VS Code or `toSrgbMapped` from its `color.ts`. The tool reports when mapping occurred, which tells you the colour lives in Display P3 or Rec.2020 and has been pulled into sRGB.
3. Check each text and surface pair with `pairRatio`, against both modes.
4. Write the result to tokens and let the registry test run.
5. Record the OKLCH value beside the hex in the source, so the next edit steps lightness and not hex digits.

## Where this stops

The engine has no gamut mapping, no Display P3 support and no alpha compositing, and its contrast model is the WCAG 2.1 ratio, whose known weaknesses with dark backgrounds and thin text are well documented. The perceptual contrast models proposed for later WCAG drafts are outside what these packages implement, and I have not tested any. `presetui`, the older theme-state engine in this family, is stale and its role has moved into `themepacks`'s `ThemeState`. The first limit you will hit in practice is the one in the table above: when a brand colour sits outside sRGB, the engine clips it, so route every generated accent through the mapper before it reaches a token file.
