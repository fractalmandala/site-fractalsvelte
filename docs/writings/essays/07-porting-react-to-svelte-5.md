---
title: "Porting React to Svelte 5 twice: a converter that drafts and a plan that records"
dek: "A Babel-based converter turns React components into Svelte 5 runes and warns about what it cannot port. A 55-component library port took the other road, with a locked rulebook and a manifest of every gap. Running both shows what each is good for."
kind: Guide
projects: fractool-react2svelte, react-to-svelte, svelte-arcui (sveltearc)
status: fractool-react2svelte - extension v0.1.0, converter core shared with react-to-svelte; sveltearc - published, v0.1.0, 54 of 55 components at "still-port"
date: 2026-10-21
---

# Porting React to Svelte 5 twice: a converter that drafts and a plan that records

Paste this into the converter:

```tsx
import { useState } from 'react';
export default function Counter({ start = 0, label }: { start?: number; label: string }) {
  const [n, setN] = useState(start);
  return <button onClick={() => setN(n + 1)}>{label}: {n}</button>;
}
```

Out comes a Svelte 5 component with `let { start = 0, label } = $props()`, `let n = $state(start)` and `<button onclick={() => n = n + 1}>`. No `setN`, no `useState`, no event-name casing to remember. The converter's eight stock samples all behave that well: I ran each through it and compiled every output with the Svelte 5.57 compiler, and eight of eight compiled.

That first result is the argument for the tool. The rest of this guide is about the cases the samples do not cover, because the monorepo contains a second port that took a different route and the two make a useful pair. `fractool-react2svelte` (and its twin `react-to-svelte`) converts a file in a few milliseconds (the eight stock samples took 54 ms in total on this machine) and tells you what it could not do. `sveltearc`, a port of 98 planned React components from the Arc library, went through a written plan, a locked convention file and a manifest per component, and it records its gaps instead of guessing past them. I ran the converter and read the plan; the numbers below are from those runs and that reading.

## How I ran it

The converter is pure TypeScript on the Babel AST: `convert.ts` (1,154 lines) discovers components and turns hooks into runes, `jsx.ts` (705) writes the template, `class-to-function.ts` (469) lowers class components, `types.ts` (206) maps React's types to Svelte's and `gen.ts` (52) prints nodes. The VS Code extension wraps it with a paste box, a right-click command on `.tsx` and `.jsx` files and warnings under the output.

Getting it to run took three steps, and each one is a finding. The extension's `package.json` lists CodeMirror and esbuild as dependencies and omits `@babel/*` altogether, so a fresh `npm install && npm run compile` cannot resolve the converter's imports. The esbuild config explains why: its comment says the converter is bundled "straight from apps/fractalgpui", so Babel resolved from that app's `node_modules`, and `apps/fractalgpui` is not in this monorepo. And `modules/react-to-svelte/@babel` holds 11 MB of Babel 7.29.7 sitting in a plain folder, which Node's resolver does not treat as `node_modules`. I installed the four Babel packages and Svelte fresh in a scratch directory, copied the converter's `lib/` there and ran it with Node 22's `--experimental-transform-types`. I tried two Babel majors. That mattered.

## What converts well

The table lists constructs I fed it and what came out. All outputs compiled.

| React | Svelte 5 output |
| --- | --- |
| `useState(x)` | `let n = $state(x)`; setter calls become assignments |
| `setU(prev => ({ ...prev, age: prev.age + 1 }))` | `u = { ...u, age: u.age + 1 }` |
| `useMemo(() => v, deps)` | `let v = $derived(...)` |
| `useCallback(fn, [])` | a plain function |
| `useEffect(fn, [])` | `onMount(() => { ... })` |
| `useEffect(fn, [dep])` | `$effect(() => { ... })`, with cleanup return kept |
| `useReducer(r, 0)` | a `$state` plus a dispatch function that calls `r` |
| controlled `<input value onChange>` | `bind:value` or `bind:checked` |
| `cond && <X/>`, `.map(...)` | `{#if}`, `{#each ... (key)}` |
| `children: ReactNode` | `children: Snippet`, `{@render children?.()}` |
| `dangerouslySetInnerHTML` | `{@html html}` |
| `style={{ width: 200 }}` (literal) | `style="width: 200px"` |
| `forwardRef` | a `$bindable` `ref` prop |
| `createContext` / `useContext` | `Symbol.for('Name')` and `getContext` |
| class with state and `componentDidMount` | `$state` object, `onMount`, a warning |

Two features stand out. The type layer rewrites React types as well as values (`ReactNode` to `Snippet`, `React.ChangeEvent<HTMLInputElement>` to an event with a typed `currentTarget`), and only for references that really come from React. And the converter refuses plainly. A class with `componentDidUpdate` is rejected with `class component A isn't converted: componentDidUpdate has no safe Svelte equivalent`. A call to a custom hook is left in place with a comment banner, `useAppStore() is a custom React hook and is left as is`, and the same text appears in the warnings list. `useImperativeHandle` is dropped with a warning that tells you to export functions and use `bind:this`.

## Where it diverges without telling you

These came from my runs; none produced a warning.

**Dependency arrays vanish.** `useEffect(() => { fetch(url + '/' + id) ... }, [url])` becomes `$effect(() => { fetch(url + '/' + id) ... })`. React runs that effect when `url` changes. Svelte tracks what the effect reads on its first synchronous pass, and it reads `id` too, so every click on the button that bumps `id` now refetches. The empty-array case maps cleanly to `onMount`, so the mismatch appears only when a list is partial, and a partial list is the case where a person deliberately chose what should and should not trigger the effect.

**Numbers lose their unit.** React appends `px` to a numeric style value. The converter does that for literals: `width: 200` becomes `width: 200px`. For a variable it writes `height: {w}` with no unit, and the number `150` produces `height: 150`, which the browser discards. The source annotates `w` as a `number`, so the information to emit `{w}px` was present.

**The type layer depends on the Babel major.** The type code reads `node.returnType`, `fn.params` and `node.typeArguments`, which are Babel 8's names for fields that Babel 7 calls `typeAnnotation`, `parameters` and `typeParameters`. The repo vendors Babel 7.29.7. Run on 7.29.7, a prop typed `render: (n: number) => React.ReactNode` becomes `render: (n: number) => Snippet` and the call in the template becomes `{render(3)}`, which renders nothing, where Svelte wants `Snippet<[number]>` and `{@render render?.(3)}`. Run the same converter on Babel 8.0.7 and the output is `render: Snippet<[number]>` and `{@render render?.(3)}`, which matches the expectation in the converter's own test (`expect(out).toContain('render?: Snippet<[Row]>;')`). Both outputs compile, so the compile-only test oracle would not notice the downgrade. The vendored copy and the converter disagree about a major version.

**Compiling is a lower bar than typechecking.** The test file's oracle is that every output "must compile with the Svelte 5 compiler". I added a second oracle, `svelte-check` in strict mode, and ran it on a converted search box. It reported two errors: `'e.target' is possibly 'null'` and `Property 'value' does not exist on type 'EventTarget'`, because the converter turned `e.target.value` into the same text with a differently typed event. Over the eight stock samples `svelte-check` flagged four files, three of them with errors, and most of those were unresolved sibling imports, which is what you get checking a file out of context, plus a sample that uses a component it never imports. The type layer does carry a context's type when the source gives one: `createContext<T>(...)` came out as `getContext<T>(Theme)` and checked clean.

**Context keys can collide.** `createContext('light')` named `Theme` becomes `Symbol.for('Theme')`. `Symbol.for` is a global registry, so two files that each define a context called `Theme` share a key.

I did not run the converter's 57 tests, which are written for Bun and for a monorepo root that is not in this checkout.

## Two outputs worth reading closely

**A class component converts, and the result is noisy.** The converter lowers `class Counter extends React.Component` with `state = { n: this.props.start }` and an arrow-function `inc` that calls `this.setState({ n: this.state.n + 1 })`. The output works. It keeps the state in a variable named `__state`, reads props through `let props = $props()` and writes the update as an immediately-invoked function with a `__previousState` parameter and a `__statePatch` object, to preserve `setState`'s merge semantics. For a one-field state that is five lines where `n += 1` would do. The README describes the class path as "conservative", and the output matches the description. A person who converts a class should expect to tidy the result by hand.

**A portal is rejected with a message that points the wrong way.** A component whose body is `createPortal(<Suspense fallback={<i>…</i>}><Heavy /></Suspense>, document.body)`, with `Heavy` from `lazy(() => import('./Heavy'))`, is refused with `No supported React component found: expected a function, class, memo, or forwardRef that returns JSX`. The function is a function and returns JSX inside a call. The refusal is correct, since Svelte has no one-to-one equivalent of `lazy` and `Suspense`, and the sentence sends the reader looking for a syntax mistake. The README lists `createPortal` and `Suspense` nowhere. A message that named them would save a few minutes for everyone who hits it.

## Two copies of the same code

`convert.ts`, `jsx.ts`, `class-to-function.ts`, `types.ts` and `gen.ts` are byte-identical in `modules/react-to-svelte/lib/` and in the extension's `src/`. The extension's `src/converter.ts` is a six-line re-export of its own local `convert.ts`, while the build comment still describes bundling from `apps/fractalgpui`, so the comment describes a layout that no longer exists. The module copy adds the tests, a `module.ts` and a README. The previous guide described the same pattern for the webview shell: one design, copied, with the fixes made in one place.

The converter's README says it was "ported from fractaldesk's react2svelte surface, then rewritten", and describes a batch command (`bun run convert:react`) that runs from `apps/fractalgpui`.

[Amrit: please say what fractaldesk's react2svelte was and who wrote it, so this guide can credit it, and say whether fractalgpui is a project that moved or one that is gone.]

## The other port: sveltearc

`packages/svelte-arcui` ports the Arc component library (uiarc.dev) to Svelte 5 and SvelteKit, using Bits UI primitives, the original CSS modules and `@humanspeak/svelte-motion` for springs. Git shows 17 commits between 30 September and 4 October 2026, and the source folder holds 55 component directories.

It did not go through the converter. The plan cites a `react-to-sveltekit` skill and subagent fan-out, and the repo carries the skill, a `PORTING-PLAN.md`, a `CONVENTIONS.md` and a numbered `tasks/` folder. What it adds to the idea of a port is process:

- **A measured inventory before any code.** The plan counts 98 component directories and about 23,700 lines, 95 using `motion/react`, 81 using `AnimatePresence`, 9 using `layoutId`, 16 depending on Radix primitives and 2 importing from `next/*`. A note beside the table says exact precision is "a matter of discovery", which is a sensible stance.
- **Decisions made once.** `CONVENTIONS.md` pins the alias (`$lib/`), the Svelte version (5.57.1), Bits UI 2.19.3, `$props.id()` for ids, `@lucide/svelte` for icons, and a React-to-Svelte table that includes rulings the converter lacks, such as keeping a `$state` seeded from a prop and silencing the warning "deliberately".
- **A DOM-parity rule for the first phase.** Never conditionally unmount what React kept mounted: seven components use Radix `forceMount` so that a spring can retarget mid-flight, and the port keeps those nodes mounted with static end-state styles.
- **A manifest per component.** Each one lists source files, target files, public API, dependencies, verification and `gaps`. Across the 55 manifests I count 164 recorded gaps, 88 of which mention motion, springs or animation, and a status field: 54 read `still-port` and one, `switch`, reads `complete`.

Two checks show where the process is thin. `scripts/check-port.mjs` verifies that each ported CSS file is byte-identical to the Arc original and that the original's props all exist on the port, but it needs the original at `../arc-library-main`. Run here, it prints `check-port: 55 component(s), 0 error(s), 110 warning(s)`, every warning being "ARC source not found". The gate exists and cannot fire without the upstream checkout. And the count claims disagree: the README says 35 components, the folder has 55 and the barrel file imports 52. The README says `Switch` and `Dialog` are wired for motion, `dialog-content.svelte` does import `svelte-motion`, and the dialog manifest still reads `still-port`.

The package declares MIT, and I found no `LICENSE` file in the folder. The README credits Arc with a link. Verbatim copies of another project's CSS modules need that project's licence to permit it.

[Amrit: please confirm Arc's licence, whether you have the author's permission to republish its CSS, and whether the package should carry a LICENSE file and an attribution notice.]

## Which to use

For a leaf component, run the converter first. It gets props, state, effects, loops and conditionals mostly right in under a second and the warnings are honest. Then treat the output as a draft: read every `$effect` against its original dependency list, check dynamic styles for units, run `svelte-check`, and confirm which Babel major the converter is running on. For a library, do what `sveltearc` did: measure the inventory, write the rulebook, and keep a gaps file next to each port, because the gaps are the part of a port that people later need.

## A review pass for converted output

The divergences above suggest a short review to run on every converted file, in this order. Search for `$effect` and set each one beside the original dependency array, since the array is the only record of what the author meant to trigger it. Search for `style=` and check every interpolated number for a missing unit. Search for `Snippet` and confirm each render prop carries its parameter list and is called with `{@render}`. Search for `getContext` and give each context a type. Run `svelte-check`. Last, read the warnings list again, because custom hooks and `useImperativeHandle` are the places where the converter hands the work back to you on purpose. In my runs that pass would have caught every divergence listed in this guide except the shared `Symbol.for` context key, which needs a rename by hand, and it takes less time than reading the output line by line.

## Using the converter

To convert in the editor, right-click a `.tsx` or `.jsx` file and choose **Convert to Svelte**, or paste into the **React → Svelte** view. Unsaved edits are included. Each output file gets a tab with a warning count, and **Save** writes the `.svelte` files beside the source after asking about overwrites.

To reproduce my runs, in an empty folder install `@babel/parser@8`, `@babel/traverse@8`, `@babel/generator@8`, `@babel/types@8` and `svelte@5`, copy `modules/react-to-svelte/lib/` in, and call `react_to_svelte(source)` with `node --experimental-transform-types`.

## The limitation you will hit first

You paste a component with a render prop or a typed event handler, the output compiles, and it is wrong in a way the compiler cannot see. The fix is two small commitments. Declare `@babel/parser`, `@babel/traverse`, `@babel/generator` and `@babel/types` at the Babel 8 major in the extension's `package.json`, and add `svelte-check` to the converter's tests next to the compile check.

## Credits

The converter runs on Babel and targets the Svelte 5 compiler. `sveltearc` ports the Arc library by its authors and builds on Bits UI and `@humanspeak/svelte-motion`.
