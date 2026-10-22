---
title: "A webview side panel in 266 lines: what the template and its three descendants teach"
dek: "A scaffold that produces a docked, maximizable VS Code panel in one command, the three extensions built on its shape, and the native tree view that shows when a webview is the wrong tool."
kind: Guide
projects: vsix-template, hungnotes, fractalstyler-vscode, oklch-lab, explorer2-main
status: vsix-template - current, scaffold only; hungnotes - v0.1.0; fractalstyler-vscode - v0.3.x features per README; oklch-lab - v0.1.0; explorer2-main - third-party (Paul Caras, MIT), v2.0.8
date: 2026-10-21
---

# A webview side panel in 266 lines: what the template and its three descendants teach

Running `node scaffold.mjs probe-tool --publisher amrit` in the `vsix-template` folder prints `created .../probe-tool` and a hint, `npm install && npm run compile`. The result is twelve files: a manifest, an esbuild script, two TypeScript files in `src/`, three files in `media/` (an icon, a stylesheet, a script) and the usual ignore files. One of the twelve is a stray `.DS_Store` that the template carries along. A search for unreplaced `{{` tokens in the output came back empty, so the three placeholders (`{{name}}`, `{{AppName}}`, `{{publisher}}`) all resolve.

I ran the scaffold and read the output. I did not run `npm install` or the build here, because the machine I work in cannot execute the macOS esbuild binaries in your `node_modules`, so everything below about behaviour at runtime comes from reading the code, and I say so where it matters.

The `src` and `media` files add up to 266 lines. They contain the whole pattern that `hungnotes` and `fractalstyler-vscode` were extracted from, and that `oklch-lab` follows closely: a panel with a header of icon buttons and a body, which docks in the side bar or the bottom panel, restyles itself to the user's VS Code theme, and maximizes with one click. This guide walks through that pattern, shows what each descendant added, lists where the seams are, and ends with `explorer2-main`, which is a different kind of extension and teaches the opposite lesson.

## The pattern in five decisions

**Two containers, one provider.** `package.json` declares two `viewsContainers`, one under `activitybar` and one under `panel`, each holding a single `webview` view (`{{name}}.view` and `{{name}}.panelView`). `activate` registers one `ViewProvider` class twice, passing `'sidebar'` or `'panel'` as its `kind`. The same code therefore appears in the activity bar and in the bottom panel, and VS Code's own drag-and-drop lets the user move the activity-bar icon to the secondary side bar. The README says exactly that: "drag the activity-bar icon onto the right side bar".

**Maximize by delegating.** The extension keeps no state about size. The `maximize` button posts a message, and `toggleMaximize(kind)` calls `workbench.action.toggleMaximizedPanel` for the panel kind and `workbench.action.toggleMaximizedAuxiliaryBar` for the side bar kind. Before calling, it asks `vscode.commands.getCommands(true)` whether the command exists and shows a message if the editor build lacks it. That guard is there because an older VS Code or a fork such as VSCodium may lack the second command. The cost of the design is that maximize in a primary side bar depends on the view having been moved to the auxiliary bar, a limitation the code comment states.

**Layout from the container's own width.** The stylesheet sets `container-type: inline-size` on `.app` and switches layout in a `@container (min-width: 640px)` block: a rail beside the main area when wide, a single column with a rail toggle when narrow. The same width also decides which of two maximize icons shows. Because the panel reflows by its own width, it behaves the same whether VS Code gave it a bottom panel, a narrow side bar or a maximized one. The script mirrors the threshold with `const WIDE = 640; // keep in sync with the @container query in main.css`, and a `ResizeObserver` writes `data-wide` onto the root. That is the one duplicated constant in the template, and the comment owns up to it.

**Theme by variable.** Every colour in `main.css` is a `--vscode-*` variable with a fallback: `--bg` reads `--vscode-sideBar-background`, then `--vscode-editor-background`, then `#1e1e1e`. This is the cheapest route to a panel that matches any theme, including any theme the user installs. The panel has no theme logic of its own.

**A small message protocol.** The webview posts `{type: 'action', id}` for any element carrying `data-action="id"`, plus `ready` on load. The extension's `onAction` is a `switch` on that id, and the file marks it `EXTENSION POINT`. The rail toggle never leaves the webview; it flips `data-rail` and saves it with `vscode.setState`, so the open or closed rail survives a reload of the view. The provider also sets `retainContextWhenHidden: true`, which keeps the whole webview alive when hidden, at the price of memory. Between `setState` and `retainContextWhenHidden` the template picks both of VS Code's persistence options and uses the first for the one value that has to survive.

The security setup is short. `getHtml` builds a `Content-Security-Policy` meta tag that allows styles only from `webview.cspSource` and scripts only with a per-load nonce, and `localResourceRoots` limits file access to the `media` folder.

## What the three descendants added

### hungnotes: a notes drawer with autosave

`hungnotes` is a markdown scratchpad. Notes are `.md` files in `~/.hungnotes` (or a configured folder), a new dated note opens on launch, and a drawer lists earlier notes. The webview is a `<textarea>`; edits go through a 250 ms debounce (`scheduleSave`) and arrive in the extension as a `save` message that writes the file with `fs.promises.writeFile`. The extension handles nine message types: `ready`, `save`, `rename`, `getNotes`, `openNote`, `newNote`, `deleteNote`, `openInEditor`, `openFolder`.

Two things differ from the template. First, the whole webview, about 460 lines of CSS, markup and script, sits inside one template literal in `extension.ts` (from the `<html>` tag around line 410 to the closing `</script>` near line 870). That file is 874 lines, so the HTML is more than half of it. The template's split into `html.ts`, `main.css` and `main.js` is the cleaner form, and `hungnotes` has not been moved onto it. Second, the markup carries no Content-Security-Policy, and `localResourceRoots` is the whole extension folder.

The notes list is built with `createElement` and `textContent`, so a hostile note title cannot inject markup there. File names still travel from the webview into `path.join(dir, filename)` for load and save without a check that the result stays inside the notes folder. `renameNote` strips path separators from the new title, so that route is covered, but `saveNote` and `loadNote` trust the webview. The webview is the extension's own code, which keeps the practical risk low, and a two-line `path.basename` or containment check would close it.

### fractalstyler-vscode: a real editor inside the panel

`fractalstyler-vscode` edits the Sass files of the styling system from the first guide. It adds three things.

The first is a second build target. `esbuild.mts` bundles `src/extension.ts` for Node and `src/webview/main.ts` as a browser IIFE into `out/webview.js`. The webview side embeds CodeMirror 6 with the Sass language support. On disk, `out/extension.js` is 48,528 bytes and `out/webview.js` is 995,963 bytes; those are the files currently built in the folder, and I did not check whether they come from a production build or a development one. Either way the webview is about twenty times the size of the host code, which is what putting an editor in a panel costs.

The second is self-save deduplication, and it solves a real problem. The extension watches the styles folder with `createFileSystemWatcher`. When the user types, the webview saves, the watcher fires for the file the webview itself just wrote, and a naive reload would replace the editor content and throw the cursor to the top. The fix records `lastSavedContent` and `lastSavedTime` for every save; in the `onDidChange` handler, if the change arrived within three seconds of a self-save and the content on disk equals what was saved, the handler skips the reload and only refreshes the file list. A change from outside, a git checkout for instance, fails the content comparison and reloads normally. The README lists the symptom this cured as "Cursor & Edit Stability (v0.3.0)".

The third is folder discovery. The README documents an order: an explicit `fractalstyler.stylesDirectory` setting first, then `src/lib/styles`, then `node_modules/@fractaldesign/fractalstyler/dist/styles`, then `src/styles` and `styles`. A comment in `getStylesDirectory` records why there is no fallback beyond that: the function "used to hardcode an absolute path from the author's laptop, which either pointed nowhere useful or, worse, got mkdir'd into existence on activation." The fix lives in this one extension, which brings up the seams below.

The extension also keeps pinned files in `workspaceState`, searches across the styles folder, and ships a `registry.json` copy (4,888 lines) synced by `npm run sync:registry`, the closed-world class list from the first guide, so completions can read it. The completion and hover work belongs to the next guide.

### oklch-lab: the pattern with tests and editor integration

`oklch-lab` is the closest to the template. Its `extension.ts` has the same `ViewProvider`, the same `retainContextWhenHidden` options, the same `toggleMaximize` with the `getCommands` guard and an `html.ts` with the same CSP and nonce. What it adds is a bridge to the editor the user is actually working in.

`colorsAt` finds the colours a command should act on: each non-empty selection, or the literal under an empty cursor, found by matching a `COLOR_LITERAL` regex on the current line. That makes Convert Color work with multiple cursors. The extension keeps `lastEditor`, updated by `onDidChangeActiveTextEditor`, with a comment explaining why: "while a webview has focus, activeTextEditor can be undefined." Without that line, the Insert button would find no editor the moment the user clicked the panel. Settings changes reach every live webview through a `broadcast` function that posts a `config` message to each of them.

It is also the only one of the three with a unit test file: `color.test.ts`, 213 lines, run with `node --test` after an esbuild step. The README claims a lossless hex-to-OKLCH-to-hex round trip "tested on 140 000 colours". The colour mathematics are the subject of the second guide in this series, where a separate round-trip measurement found 129 of 140,608 sampled colours changing, so the exact figure depends on which converter and which precision you test. I tried `npm test` on this machine and it stopped at `esbuild: not found`, so the test results are the author's claim and I did not observe them.

## The native alternative: explorer2-main

`modules/explorer2-main` is a VS Code extension that holds two independent file trees in the side bar, "Panel I" and "Panel II", with cut, copy, paste, rename, duplicate and drag-and-drop between them. Its author is Paul Caras. The `package.json` names the author as Paul Caras, the licence file is MIT with a 2026 Paul Caras copyright line, and the homepage and repository point to `github.com/paulcaras/explorer2`. It sits in `modules/` next to the author's own projects.

[Amrit: this guide credits explorer2 to Paul Caras on the strength of the package metadata and licence. Please say whether you modified it, why it is in the monorepo (a reference, a fork, a tool you use) and whether you want it described as vendored or forked. The licence requires keeping the copyright notice either way.]

What makes it useful here is the part it leaves out: it uses no webview. The two panels are `vscode.window.createTreeView` calls with a `dragAndDropController`, and the source is split into `commands/`, `controllers/`, `models/`, `providers/`, `services/` and `utils/` files, 462 lines in the two top-level files plus the module folders. A tree view gets icons from the user's theme, context menus, keyboard navigation, selection and accessibility from VS Code for free. Rebuilding that inside a webview would mean writing all of it again and keeping it in step with the editor. `fractalstyler-vscode`'s file drawer is a webview list, and it needed custom code for pinning, search and keyboard movement as a consequence.

The decision rule the four extensions suggest: if the content is a list or a tree of things the editor already knows about, use a tree view. If it needs a text area, a canvas, sliders or any layout of its own, use a webview. Here `hungnotes` (a text area), `fractalstyler-vscode` (a CodeMirror editor) and `oklch-lab` (graphs and sliders) are on the right side of the rule, though the drawer inside the first two is a list that a tree view could in principle have served.

## Where the template has seams

These are the things I found by reading, in order of how likely you are to hit them.

1. **The template is copied, not consumed.** `hungnotes` still carries its HTML in `extension.ts`, `fractalstyler-vscode` builds its own markup, and only `oklch-lab` follows the template's file split. A fix made in one place, such as the removed laptop path, does not reach the others.
2. **Dead Svelte files.** `hungnotes/src/NotesDrawer.svelte` (255 lines) and `fractalstyler-vscode/src/webview/DrawerShell.svelte` (319 lines) exist, but nothing imports either one and neither esbuild config has a Svelte plugin. Searches for both names in sources, manifests, build scripts and READMEs found no reference. They look like a planned move to Svelte that was not wired up. Delete them or finish the move.
3. **No CSP in two webviews.** `hungnotes` and `fractalstyler-vscode` load their scripts without a nonce, and the template's policy is absent. In `fractalstyler-vscode`, `main.ts` line 513 interpolates a file name into `innerHTML` unescaped; the name comes from the user's own styles folder, so the risk is small, but a CSP is the net that catches the day it is not.
4. **Nonces from `Math.random`.** Both the template and `oklch-lab` build the nonce with `Math.random().toString(36)[2]` repeated 24 times. A nonce exists to be unguessable, and `crypto.randomBytes(16).toString('base64')` is the one-line replacement.
5. **Documentation gaps.** The template's own README ends with `Dev: TODO`, `Desktop: TODO`, `Build: TODO`, which breaks the root `AGENTS.md` rule that every project README carry run, desktop and build commands. The `fractalstyler-vscode` README tells readers to run `npm run buildx`, but `package.json` defines `build`, `compile`, `watch`, `package` and the registry scripts, with no `buildx`.
6. **The stray `.DS_Store`** in the template, which every scaffolded project inherits.

## Using it

To start a new panel extension:

```sh
node vsix-template/scaffold.mjs my-tool --publisher amrit --install
cd my-tool && npm run compile
```

Press F5 in VS Code for an Extension Development Host, then add a header button by putting `<button data-action="id">` in `src/html.ts` and a `case 'id':` in `onAction`. To package, `npm run package` writes a `.vsix`, which the README installs with `codium --install-extension` or `code --install-extension`.

The README names the extension points: header buttons in `html.ts`, body content in the `main` and `rail` slots, styling in `media/main.css`, webview behaviour in `media/main.js`, and the wide breakpoint in two places (`640px` in the CSS and `WIDE` in the script).

## The limitation you will hit first

The first thing a second author hits is that three extensions share a design and no code. The first fix to the shell, the nonce, the guard on maximize, the CSP, has to be made by hand in each of them. The remedy is a small shared package for `getHtml`, `toggleMaximize` and the message plumbing, consumed by all three, with the template reduced to a file that imports it. That is a day of work and it would turn four copies of the same 266 lines into one.

## Credits

The webview, view-container and command APIs are VS Code's. `fractalstyler-vscode` builds its editor on CodeMirror 6 and `@codemirror/lang-sass`. `explorer2-main` is Paul Caras's extension, used under the MIT licence.
