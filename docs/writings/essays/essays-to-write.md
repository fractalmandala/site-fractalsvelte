# Essays to Write

## Guides and how-tos

**1. Building a styling system as a public API: Fractalstyler from tokens to shells**
A full walkthrough of the L0–L5 layer model, treating the class registry and tokens as the contract a consumer codes against, rather than an implementation detail.
*Draws from:* fractalstyler, elyx/fs-v1, fractalsvelte (docs site), styles-intellisense

**2. OKLCH for working designers: color math, gamut, and contrast you can actually reason about**
A practical guide to OKLCH, OKLab and sRGB conversion, gamut clipping, and WCAG contrast, with the theme registry as the worked example.
*Draws from:* themepacks, oklch-lab, presetui, fractal-zed-themes

**3. Writing a zero-dependency syntax highlighter that returns HTML strings**
How to design a DOM-free tokenizer with first-class Svelte and indented Sass grammars, then wrap it in adapters for Svelte, mdsvex and remark without hydration cost.
*Draws from:* pop, pop-svelte, pop-mdsvex, pop-remark

**4. One theme, three editors: compiling a palette into VS Code, Zed and web themes**
Covers generating complete theme families from a small palette, token schemas for Zed, and the "edit base colors, derived uses follow" approach.
*Draws from:* themer-studio, fractal-zed-themes (gen-tokens.py, new-theme.py, import-themepacks.py), themepacks, arvecta

**5. Building VS Code webview extensions that feel native: a scaffold-first approach**
Extracting a deterministic template from shipped extensions, theming with VS Code's own tokens, docking anywhere, and packaging a VSIX.
*Draws from:* vsix-template, hungnotes, fractalstyler-vscode, oklch-lab, explorer2-main

**6. Live, folder-driven IntelliSense for any Sass/CSS codebase**
How to index a styles folder at runtime for class and custom-property completion with hover docs, with no pre-generated list, including source detection order and ejected-copy precedence.
*Draws from:* styles-intellisense, fractalstyler-vscode

**7. Porting React components to Svelte 5 runes: an honest field guide**
What maps 1:1 (state, effects, props, children to snippets), what doesn't, and why a converter should emit warnings rather than pretend.
*Draws from:* fractool-react2svelte, react-to-svelte module, sveltearc UI (the Arc UI port)

**8. Generating component docs from the AST, not from hand-written prose**
A blueprint for zero-drift documentation where props, types and examples are extracted from Svelte source.
*Draws from:* create-docs-svelte, fractalsvelte-ui, fractalsvelte

**9. Making a dockable workspace in pure Svelte 5: the layout as a `$state` tree**
Splits, tabs, floating and hidden panels, persistence and keyboard access, built recursively from a serialisable config with no imperative DOM engine.
*Draws from:* modular-svelte, trellis-svelte, sveltefractalshori (HorizonLayout)

**10. Getting started with GPUI: a Svelte developer's map of Zed's UI engine**
Entities, views, elements and layout, explained from the perspective of someone used to component frameworks, using your own GPUI crates as examples.
*Draws from:* modular, pi-chat, fracoder, gpui-svelte, mcp/gpuiskills-mcp

**11. Adding an agent chat to any native app over pi's RPC mode**
Running `pi --mode rpc` as a child process, turning the JSONL event stream into a transcript, and building the composer, sessions browser and settings around it.
*Draws from:* pi-chat, fracoder2, pifracta

**12. Persistent bots with a self: designing a multi-bot kernel on durable state**
Data model, memory algorithm, policy wrapper and known gaps for long-lived bot identities that own many chats.
*Draws from:* multibots (BOTS-KERNEL.md), sabha, opendots-gpui (Loka), cuamy

## Reviews and analysis

**13. Design-to-code round trips: marks, bridges and surgical AST edits**
A deep analysis of the `code → DOM → host → edit-engine → code → HMR` loop: injecting `file:line:col` marks with the project's own compiler, the overlay bridge protocol, and why byte-level edits beat regeneration.
*Draws from:* svelte-surface, monocode, svelte-design-studio

**14. Three shells for one design studio: Zig + WebKit, WKWebView, and Tauri compared**
Binary size, launch time, webview behavior and developer cost across the native shells you've actually built.
*Draws from:* sveltable (Zig, 386 KB binary), svelte-surface (WKWebView), kramana and pandacode (Tauri 2)

**15. Layout is a tree, flow is a graph: why diagram tools need two grammars**
The case for separating containership (which compiles to flex markup with gaps inferred from geometry) from sequence (which gets routed and exported to Mermaid).
*Draws from:* studio-canvas, machines-ui (workflow builder), unadi

**16. Embeddable page builders: what an Elementor-style editor owes its host**
Host-owned persistence, HTML/CSS import, data bindings and AI editing, and where the line between builder and app should sit.
*Draws from:* unadi, websvelter, sveltable

**17. Forking Zed: what you keep, what you cut, and what it costs**
A candid review of building lean editors on Zed and Gram forks, covering crate pruning, platform crates, and the maintenance burden of a permanent fork.
*Draws from:* fracoder, fracoder2, pifracta, sabha (Gram fork plan)

**18. Fractal panels as an editor paradigm**
Analysis of a single zoomable layout where every view (files, terminals, git, debugger) is a pane you can split, drag, park or float, and how it compares to conventional IDE chrome.
*Draws from:* fracoder, modular (park deck, camera navigation), trellis-svelte

**19. Monospace as a design language: ASCII charts, terminal motion and character-drawn UI**
A review of what character-grid UI does well (density, honesty, docs-adjacency) and where it breaks.
*Draws from:* machines-ui, fractalgraphy plans, monocode

**20. 35,000 icons, one import style: consolidating icon families without bloat**
Tree-shaking, short-prefix imports, Web Animations API animation, and shape-morphing across 34 families.
*Draws from:* fractalicons (ANIMATED-MAP.md, sources.json)

## Surveys and assessments

**21. The agent-workspace landscape in late 2026: a hands-on survey**
A comparison of desktop apps that run Claude Code, Codex, OpenCode, Kimi and others side by side: local-first design, ACP, multi-device sync, terminals and browsers in one window.
*Draws from:* table, pandacode-main, rtam, pifracta, cuamy

**22. Closing the world: can deterministic pipelines stop AI styling drift?**
An assessment of closed vocabularies, declarative recipes, AST linting and multi-gate contract verification. What they caught, what slipped through, and why some of these efforts went stale.
*Draws from:* negentropy, negentropy-ui (11-gate verifier), ui-automation-playbook, fractalstyler registry

**23. Spring physics in UI: a catalogue and an assessment**
What 153 micro-interactions taught you about which motions earn their place, plus the parameters that matter and reduced-motion handling.
*Draws from:* kinetics, spanda, svelteutils, fractalsvelte-ui motion primitives

**24. Benchmarking LLMs as UI designers**
Methodology and findings from streaming parallel design variations across providers with editable prompt templates, covering how to judge outputs fairly.
*Draws from:* sveltekit (design benchmark studio), negentropy-ui, grokbotmade (Rta UI)

**25. Svelte 5 component libraries without Tailwind: an assessment of the approaches**
Scoped CSS in cascade layers versus CSS Modules on semantic tokens versus a global utility registry, compared using your three libraries as test cases.
*Draws from:* fractalsvelte-ui, sveltearc UI, grokbotmade, fractalstyler

**26. What agents can and can't rebuild from a shipped app bundle**
An assessment of a 10-agent reconstruction run: where orchestration succeeded, where it stalled, and the ethical and licensing lines that should constrain such work.
*Draws from:* code2des2code (context.md, REVERSE-ENGINEERING.md)

## Essays and reflective pieces

**27. When `_08_own.sass` hits 1,800 lines: on the failure modes of a styling system**
An essay on what it means when a consuming app grows its own BEM layer anyway, and what that says about the gap between a system's intent and its ergonomics.
*Draws from:* fractalstyler, fracta-era1, negentropy

**28. Writing for two readers: designing tools that humans and agents both use**
On greppable registries, MCP servers, cookbooks and scaffolds (`scaffold:component`, `release:sync`) as a second interface, and why "just tell your agent to use this" is a design target.
*Draws from:* root AGENTS.md and README, fractalstyler agent plugin, mcp/capture-mcp, mcp/gpuiskills-mcp, vsix-template

**29. Yathā piṇḍe tathā brahmāṇḍe: self-similarity as a software architecture principle**
A philosophical piece tracing the fractal idea across tokens, layouts, panels and workspaces, and asking where self-similarity clarifies a design and where it becomes a metaphor that overreaches.
*Draws from:* fractalstyler, fracoder, modular, trellis-svelte, studio-canvas

**30. Three months, forty projects: notes on building in parallel with agents**
A retrospective on multi-agent development, covering the status taxonomy (current, published, stale, uncertain), why so many repos went stale, and what a solo builder should consolidate, publish or let go.
*Draws from:* the whole monorepo, especially AGENTS.md, packages/index-packages.json, and the stale entries (kinetics, spanda, presetui, negentropy, websvelter)