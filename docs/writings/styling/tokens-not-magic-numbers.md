---
title: Never hardcode a value a token covers
tags:
 - accessibility
 - css
 - design-systems
category: styling
---

Golden rules I have had to paste into prompts, because otherwise they evaporate:

1. Never hardcode a value a token covers (`+gap(m)`, `+radius(12)`, `+bg(surface)`).
2. Compose fractals (`+surface`, `+stack`, `+cluster`); write raw CSS only for genuinely unique lines.
3. Express component state on `data-*` / `aria-*`, never modifier classes.
4. Do not invent class names. A composed string like `class="row ycenter xbe..."` is a crime if those names are not in the system.

Tokens used nowhere get deleted. Tokens used in two places get questioned.
