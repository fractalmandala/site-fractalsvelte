---
title: "One theme, three editors: compiling a palette into VS Code, Zed and web themes"
dek: "A Zed generator that expands a handful of colours into 190 style keys and 50 syntax captures, a VS Code editor that works backwards from 231 colour literals to 13, and the web registry that feeds both."
kind: Guide
projects: themer-studio, fractal-zed-themes (gen-tokens.py, new-theme.py, import-themepacks.py, check-themes.py), themepacks, arvecta
status: fractal-zed-themes - current, v0.1.0 against Zed v1.22.0; themer-studio - VS Code extension, v0.1.0; themepacks - published, v0.1.0; arvecta - hand-written Zed theme, v0.0.1, extension manifest still carries template placeholders
date: 2026-10-21
---

# One theme, three editors: compiling a palette into VS Code, Zed and web themes

Running `python3 scripts/new-theme.py --name "Essay Probe" --out probe.json` inside `fractal-zed-themes` prints one line: `wrote probe.json (190 style keys, 50 captures)`. The script was given a name. Everything else came from a palette dictionary of eight base colours, six semantic colours and a syntax map, expanded by rules into every token Zed understands. Editing one hex in that dictionary and running the script again changes every key that depends on it.

That is the shape this guide teaches, and the guide also corrects a tidy story. The ecosystem has no single compiler from one palette to three editors. It has two pipelines that point in opposite directions and meet at a common idea: **edit the base colours and let the derived uses follow.** The Zed side expands a small palette downward into many tokens. The VS Code side starts from a finished theme file and folds its colour literals upward into a small palette that a person can edit. The web side, `themepacks`, holds the registry both draw from. Following the three in turn shows where the idea carries and where it needs a bridge that nobody has built.

## Three surfaces, three sizes

Each target has a different token surface, and the sizes decide how the design has to work.

| Target | Token surface | Source of the count |
| --- | --- | --- |
| Web (Fractalstyler) | 32 colour tokens in the `FractalTokens` interface | `themepacks/src/lib/types.ts` |
| Zed | 190 style keys and 50 syntax captures | `tokens.json`, generated from Zed v1.22.0 |
| VS Code | about 250 workbench colours plus `tokenColors` | Theme Studio's README; the bundled sample holds 231 colour literals |

The web surface is small enough to author by hand. The other two are large enough that nobody maintains them by hand, which is the problem Theme Studio's README states: "those colors resolve to only a handful of base values", one accent repeated thirty times and one border colour on every widget.

## Zed: generating from the editor's own schema

A Zed theme is JSON, and Zed "silently ignores unknown keys", in the words of the repo README. A typo in `editor.foreground` produces a theme that fails to colour one thing and reports nothing. The first piece of the pipeline therefore does not touch a palette at all. `scripts/gen-tokens.py` reads `crates/settings_content/src/theme.rs` from a pinned Zed release (v1.22.0 today) and writes three files: `TOKENS.md` for people, `tokens.json` for scripts and `theme.schema.json` for editor autocomplete. The README explains the choice of source: the list comes from the release actually installed, "not from the schema published on zed.dev - that one is stale."

The generated `tokens.json` has fifteen groups holding 190 tokens plus 50 syntax captures. It is the closed vocabulary for Zed, with the same role as `registry.json` in Fractalstyler: a machine-readable list that every other script consults.

`scripts/check-themes.py` is the gate on top of it. It rejects unknown token names (with a closest-match suggestion), invalid hex colours, bad `appearance`, `font_style` and `font_weight` values and missing required fields. Run on the whole `themes/` directory it printed `59/59 files valid, 116 theme(s)`.

## From eight colours to 190 keys

`new-theme.py` is where the expansion happens. A palette is built by a helper, `_dark(...)`, that takes eight positional colours (`bg`, `surface`, `elevated`, `element`, `border`, `text`, `muted`, `accent`), six semantic colours as keywords (`success`, `error`, `warning`, `info`, `hint`, `predictive`) and a `syntax` dictionary. The helper returns a flat dictionary of roles and derives the rest of them in place:

```py
"border_variant": surface,
"border_focused": accent,
"text_placeholder": muted,
"line_number_active": text,
"match": warning + "40",
"created": success,
"deleted": error,
```

The snippet shows the mechanism in its plainest form. A role is either one of the base colours or a base colour with an alpha suffix appended: `warning + "40"` is the warning hue at 25% opacity. `_light(...)` calls `_dark(...)` and overrides the three values whose alpha conventions differ on a white page (`border_transparent`, `match`, `active_match`). One builder serves both appearances.

A second stage, `resolve_roles`, adds the roles that depend on the appearance. Ghost elements, the translucent hover and pressed states, are overlays in black on dark themes and white on light ones, at fixed alphas (`08`, `14`, `1f`, `0f`). Every semantic role gains a `_bg` twin at alpha `40`. Each ANSI colour gains a dim variant made by `blend(color, bg, 0.35)`, a linear mix in sRGB.

The last step, `build_family`, walks `tokens.json` and asks `role_for(token)` which role each token takes. `role_for` is a priority ladder: an `EXPLICIT_ROLES` dictionary for tokens whose role the name does not reveal (`"editor.active_line.background": "active_line"`), a semantic table, then pattern rules (`border*` is `border`, `text*` ending in `.muted` is `text_muted`, `vim.*` follows the mode table). A token with no rule raises `KeyError: no role for token ... add it to EXPLICIT_ROLES`. The raise is the useful part. When Zed adds a token in a later release and `gen-tokens.py` picks it up, the generator stops and names the gap, and nothing ships with an unstyled hole.

Syntax captures take a related path. `build_family` reads each capture from the palette, falls back to its parent (`type.builtin` takes `type`'s colour, mirroring Zed's own fallback) and raises if neither exists. Comments, documentation comments and markup punctuation are set in italic.

The decision to pick here is how much to derive. Fewer base colours make a theme easier to edit and flatter in character, because every hover and border becomes a function of the same eight inputs. More base colours restore control and bring back the hunt-and-replace problem. The generator's choice is eight plus six plus a syntax map, with ghost-element alphas fixed in code. A theme author who disagrees with one of those fixed alphas edits the script, not the palette, which is the cost of the choice.

## Importing the web registry into Zed

`import-themepacks.py` converts two of the registry's collections into Zed themes through the same builder. Vecta (38 families) and Fracta (19 families), 57 files holding 114 themes, each family carrying its light and dark variants so Zed's toggle works. Running `--dry-run` against the source printed `dry run: 57 files (114 themes)`. Two further files, `fractal-dark.json` and `paper.json`, come from `new-theme.py` directly, which accounts for the 59 files and 116 themes in the directory.

The two collections are missing different things. Vecta has complete interface semantics and no syntax palette, so the importer maps captures onto its accents: `comment` from `text-muted`, `string` from `success`, `keyword` from `theme-color-alt`, `number` from `warning`, `function` from `info`, `tag` from `danger`. Fracta is syntax-first and has no red, so the importer chooses the six semantic anchors by hue band. It looks for a colour already in the theme whose hue falls in a band (for example 335 to 30 degrees for `error`) with saturation of at least 0.18. Failing that, it rotates the most saturated colour in the theme to a target hue with `shift_hue`, keeping lightness, and caps saturation at 0.75. Achromatic themes keep their neutral fallback instead of gaining a hue. The docstring gives the cases the rule was written for: Newsprint is grey and red, Augur is green and blue, Green Lantern is green only, Monoline Ink is monochrome.

The hue arithmetic is plain HSV and not OKLCH. A rotation that keeps HSV value changes perceived lightness, and the previous guide measured how far HSL lightness strays from perceived weight. That is a candidate for replacement with the OKLCH tools described in the guide on colour math.

## VS Code: folding a theme upward

Theme Studio takes the opposite approach. A VS Code theme already exists as a JSON file with `colors`, `tokenColors` and `semanticTokenColors`, and the job is to make it editable. `themeIndex.js` scans the file text with a hand-written scanner that tracks nesting, records every string that is a colour literal (`#RGB`, `#RGBA`, `#RRGGBB`, `#RRGGBBAA`) and stores its exact character range, excluding the quotes. The comment on `indexTheme` states why: "Formatting is never rewritten because we only report ranges; substitution happens later on those ranges alone."

Each literal splits into a base and an alpha suffix. `#F0873A40` becomes base `#F0873A` and alpha `40`. Occurrences group by base, and the groups form the palette. The shipped sample theme, run through `buildStudioState`, gave 231 colour occurrences resolving to 13 base colours, each carrying its use count, alpha variants, source sections and paths.

`palette.js` then assigns roles. `ROLE_RULES` is an ordered list of key lists: the first rule whose keys appear among a base colour's occurrences wins, so the first rule, `danger`, lists `errorForeground`, `editorError.foreground`, `editorGutter.deletedBackground`, `charts.red` and a handful of other error keys, and the earliest rules are the most specific. Some bases on the sample theme stay `unassigned` when no rule matches their keys, which marks the limit of heuristic naming. The studio also builds a contrast report from the palette. On its own sample it flags muted text at 2.97:1 and the accent at 2.51:1.

Editing one swatch rewrites every range for that base, with the alpha suffix preserved, through VS Code's `WorkspaceEdit`. Undo, redo and dirty state belong to the editor, and one ripple is one undo step. Export writes either a theme JSON or a complete theme extension to `~/.vscode/extensions/<publisher>.<name>-<version>/`, with a manifest built from a slug of the label and a `uiTheme` of `vs`, `vs-dark`, `hc-black` or `hc-light`.

So VS Code gets the base-colour idea from the outside. The studio does not generate a theme, and nothing in `themepacks`, `fractal-zed-themes` or `arvecta` emits `tokenColors` (a search of those three trees found none). A registry theme cannot yet become a VS Code theme by script.

## The web side: tokens by name

The `themepacks` registry stores each styler theme with 32 colours keyed by the Fractalstyler token names. The previous guide counted them: 503 themes in nine sets, 76 of them in the selectable `styler` group. A web theme has no derivation step to speak of, because the token names are the roles. `ThemeState` applies a theme by writing attributes on `<html>`, and Fractalstyler's CSS reads `--bg`, `--text-primary`, `--border` and the rest from the active mode.

In relation to the Zed generator, the web registry is a source of palettes, not a pipeline. Vecta's 32 named colours map onto Zed's 190 keys through the role table, so the same names that style a button style the Zed sidebar.

## Where the chain is weak

I audited all 116 Zed themes in the directory with a small script that computes WCAG contrast between each theme's `editor.background` and four foregrounds. These figures are computed from the JSON files, not measured in Zed.

| Foreground on `editor.background` | Minimum | Median | Below 4.5:1 | Below 3:1 |
| --- | --- | --- | --- | --- |
| `editor.foreground` | 2.04 | 15.56 | 1 of 116 | 1 |
| `text.muted` | 2.03 | 3.42 | 112 of 116 | 25 |
| `comment` | 2.03 | 3.41 | 114 of 116 | 26 |
| `keyword` | 1.00 | 5.90 | 19 of 116 | 6 |

Muted text and comments sit under 4.5:1 in nearly every theme, which is defensible for comments as a design choice and indefensible once 26 themes fall under 3:1. The outliers are worse. In **Green Lantern Light** the keyword colour is `#ffffff` on a `#ffffff` background, ratio 1.00, so keywords vanish. In **Green Lantern Dark** the editor foreground is `#444444` on `#090909`, ratio 2.04.

Both defects come from the source data. The Fracta palette for Green Lantern Light has `key: #ffffff`, and the dark variant has `fg: #444444`. The importer carried them through faithfully, which is what an importer should do. Nothing in the chain asks whether the result can be read, because `check-themes.py` validates structure and `new-theme.py` assumes its palette is sound. A schema checker cannot catch a legibility fault, and the only defence is a contrast gate in the same place.

Two other seams showed up. The importer's `DEFAULT_SOURCE` hardcodes `/Users/amrit/fractaldesign/packages/rtastyling/packages/themepacks/src/lib/canonical`, and no `rtastyling` folder exists under `packages/` today, so a run without `--source` has a path that no longer resolves; the docstring repeats the stale location. And `arvecta` holds four hand-written themes (Arvecta Light with 78 style keys, Arvecta Dark with 70, Cremele Light with 45, Cremele Dark with 190) next to a manifest whose `repository` still reads `https://github.com/your-name/my-zed-extension` and whose README is the placeholder. The first three carry far fewer keys than the generator's 190, so Zed fills the rest from its defaults. That works, and it also means those themes inherit colours nobody chose.

## A gate for legibility

The smallest repair is a check in the same family as `check-themes.py`. The sketch below is written against the real structure of the theme files (`themes[].style`, `editor.background`, `syntax.<capture>.color`) and the WCAG formula:

```py
def lum(h):
    h = h.lstrip('#')[:6]
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]

def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
```

For each theme, call `ratio(style['editor.foreground'], style['editor.background'])` and the same for `syntax.keyword.color`, and fail under 4.5. Keep comments at a lower floor of 3.0, and print the theme name. On the current directory the gate would stop two themes immediately and list 26 for the comment floor.

## Using the pipeline

To make a new Zed family from a palette, edit the dictionaries at the top of `new-theme.py` (or copy a palette), then:

1. Run `python3 scripts/new-theme.py --name "My Theme" --appearance light --palette paper --out themes/my-theme.json`.
2. Run `python3 scripts/check-themes.py themes/my-theme.json`.
3. In Zed, run `zed: install dev extension` and pick the folder.

The README's own advice applies: omit any token you do not care about, because Zed refines a theme over its built-in default for the same appearance. To regenerate the Vecta and Fracta families after changing the registry, pass the source explicitly:

```sh
python3 scripts/import-themepacks.py --source packages/themepacks/src/lib/canonical
```

To bring the same palette into VS Code, open an existing theme file in Theme Studio, edit the swatches and export. A new `new-theme.py` target for VS Code does not exist.

## The limitation you will hit first

The missing piece is the bridge between the two pipelines: a function from a `FractalTheme` to a VS Code theme, built from the same role table the Zed generator uses. The role names are almost there already (`bg`, `surface`, `border`, `text_muted`, `accent` map one to one onto VS Code's `editor.background`, `sideBar.background`, `panel.border`, `descriptionForeground` and `focusBorder`), and Theme Studio's `ROLE_RULES` already knows which VS Code keys belong to which role. Until someone writes that function, "one theme, three editors" holds for two of them, and the third needs a person with a mouse.
