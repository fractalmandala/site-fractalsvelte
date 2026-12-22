---
title: "Usage patterns"
description: "Parts, class merging, render props and the conventions every component shares."
source: "packages/negentropy-ui/src/docs/guides/patterns.md"
---
A component is a **Root** plus its **Parts**, imported together from
`#lib/components/<name>`. The wrapper forwards every prop to the ui-sdk part
and adds classes and variant props — it never reimplements behavior. Anything
the ui-sdk part accepts (HTML attributes, callbacks, snippets) passes straight
through.

Compose the parts inside the root. Tabs is a typical multi-part component: a
list of tabs and a panel per tab, matched by `value`.

Variant props like `tone` and `size` pick a preset of Fractalstyler classes.
Your `class` is joined to it with `cn()` (clsx), which keeps every class.
Fractalstyler settles a conflict by cascade order, not by order in `class`:
within one scale, the larger steps come later, so `radius-full` beats the
preset's `radius-md` and `px-lg` beats `px-bs`. To override a preset, add the
class for the step you want, without forking the component.

Two snippets give you full control. `render` swaps the element a part renders
— spread the provided `props` onto your own element to keep the behavior.
`children` receives the part's `state` so you can render from it.

Start uncontrolled with `defaultValue` / `defaultOpen`, or take control with
`bind:value`, `bind:open` or `bind:checked`. The binding chains through the
wrapper to the ui-sdk part. Change callbacks like
`onValueChange(value, details)` tell you why a change happened, and
`details.cancel()` can stop it.

ui-sdk exposes state as data attributes, not JavaScript. Style them with
attribute selectors in your own CSS, loaded after the Negentropy imports. There
is no `data-state` — the attributes are specific, like `data-open` and
`data-checked`.

| Attribute                | Meaning                                                        |
| ------------------------ | -------------------------------------------------------------- |
| `data-slot`              | Which part this element is (e.g. root, trigger, content).        |
| `data-open` / `data-closed` | Popup or disclosure open state.                              |
| `data-checked`           | Switch / checkbox / radio on state.                              |
| `data-selected`          | The chosen tab, option or item.                                  |
| `data-highlighted`       | The item under keyboard / pointer focus in a list.               |
| `data-disabled`          | The part is disabled.                                            |
| `data-orientation`       | `horizontal` or `vertical` (tabs, slider, separator).            |
| `data-side` / `data-align` | Where an anchored popup landed relative to its trigger.        |
