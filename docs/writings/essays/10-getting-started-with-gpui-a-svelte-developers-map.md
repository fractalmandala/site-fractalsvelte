---
title: "Getting started with GPUI: a Svelte developer's map of Zed's UI engine"
dek: "Entities, views, elements and layout, read through your own crates. Each GPUI idea is set beside the Svelte 5 idea it replaces, with a measured run of the pure-Rust layout model that sits under the docking work."
kind: Guide
projects: modular (modules), pi-chat (modules), fracoder (apps), gpui-svelte (published, source outside this tree), mcp/gpuiskills-mcp
status: modular - module, fractal crate v0.1.0 (99 tests, GPL-3.0-or-later), modular_workspace layer lives inside a Zed-style workspace; pi-chat - module, pi_chat_core plus pi_chat_gpui; gpui-svelte - published on npm, Apache-2.0; gpuiskills-mcp - MCP server serving 14 GPUI skills
date: 2026-10-21
---

# Getting started with GPUI: a Svelte developer's map of Zed's UI engine

A project row in `pi-chat`'s sessions list has one click handler, and the handler is the quickest introduction to GPUI there is:

```rust
.on_click(cx.listener(move |this, _, _, cx| {
    if !this.expanded.remove(&toggle_cwd) {
        this.expanded.insert(toggle_cwd.clone());
    }
    cx.notify();
}))
```

Read it as a Svelte developer would. `this.expanded` is a set of expanded project paths, plain state with no wrapper around it. The handler mutates it. Then `cx.notify()` says that something changed. In Svelte 5 you write `expanded.add(path)` against a `SvelteSet` or a `$state` proxy and the compiler arranges the rest. In GPUI there is no proxy, so the line that triggers the redraw is the one you write yourself. That single difference, explicit invalidation, explains most of what feels foreign about the framework, and most of what makes it fast.

This guide maps GPUI's vocabulary onto Svelte 5's, using the Rust crates in the monorepo as the examples: `pi-chat` for views, entities and async work, `modular` for layout and custom elements, `gpui-svelte` for the bridge back to Svelte, and `gpuiskills-mcp` for teaching agents the whole thing. GPUI is the UI engine inside Zed. The monorepo carries it in several forms: Zed-derived applications such as `fracoder` and `pifracta` vendor their own copy, and the `pifracta` copy's README describes itself as part of "the Gram Editor", a fork of the Zed implementation that "may differ from it in various ways". The examples below quote code from the monorepo's crates and from that vendored copy. Where a claim needs the reader to trust a number, I ran it.

## Application, windows, entities

A GPUI program starts with an `Application`, which runs a callback with an `App` handle, and the callback opens windows and registers a root view. Everything alive in the program is owned by that `App`. Your structs do not own each other. They live in a table inside the `App`, and you hold handles.

The handle is `Entity<T>`. The file `entity_map.rs` in the vendored GPUI shows the storage: a `SlotMap` keyed by `EntityId`, with reference counts, weak counterparts and leases for mutable access. When `pi-chat`'s `PiSessionsView` stores `chat: Entity<PiChatView>`, it stores a reference-counted pointer into that table, much as a Svelte component might hold a reference to a shared `$state` class instance. Reading goes through the app: `self.chat.read(cx).cwd()`. Writing goes through the app too, as `self.chat.update(cx, |chat, cx| chat.open_session(path, cwd, cx))`. The closure receives a mutable borrow of the chat and a fresh context scoped to it, and the borrow ends when the closure returns.

Why route every access through `cx`? Rust's ownership rules would forbid two views holding `&mut` to each other, and GPUI's answer is to hold the data centrally and lend it out one borrow at a time. The cost is syntax. The benefit is that you cannot create the aliasing bug that bites in every other retained-mode toolkit, where a callback mutates something the renderer is reading.

A weak handle, `WeakEntity<T>`, exists for the cases where the referent might vanish. `ParkDeck` in `modular_workspace` holds `workspace: WeakEntity<Workspace>` and begins its render with `let Some(workspace) = self.workspace.upgrade() else { return div().into_any_element(); }`. A child that refers to its parent holds it weakly, for the same reason a Svelte store subscription needs a cleanup: otherwise the child keeps the parent alive.

Creating an entity is `cx.new(|cx| PiChatView::new(project_dir, cx))`. The closure gets a `Context<PiChatView>`, which is the nearest thing GPUI has to `this` plus the component lifecycle. It is how an entity talks to the framework: `cx.notify()`, `cx.emit(event)`, `cx.spawn(...)`, `cx.subscribe(...)`, `cx.focus_handle()`, `cx.listener(...)`.

## Views: structs that implement Render

A view is an entity whose type implements `Render`. The trait has one method:

```rust
impl Render for ParkDeck {
    fn render(&mut self, _window: &mut Window, cx: &mut Context<Self>) -> impl IntoElement { ... }
}
```

A Svelte component is a file with script, markup and style. A GPUI view is a struct with fields, a constructor, some methods and a `render` function. The struct is the `<script>`. The `render` function is the markup. Style is applied inline through builder methods, which we come to next.

The element tree that `render` returns is rebuilt whenever the view draws and dropped afterwards. The module docs in `element.rs` say it outright: elements are constructed by calling `Render::render` on the root view, laid out, painted, and "before the start of the next frame, the entire element tree and any callbacks they have registered with GPUI are dropped and the process repeats." No virtual DOM exists, and no diff either. The tree is a throwaway description built from your state each frame, cheap enough to rebuild because it is a nest of small structs. Svelte spends effort at compile time to avoid recreating DOM. GPUI makes the description so light that recreating it is fine, and spends its effort on caching layout and text shaping.

Two practical consequences follow. First, `render` should read state and build elements, and nothing else; side effects belong in handlers and constructors. Second, the whole closure environment in `render` is rebuilt every time, so a handler that captures a value (see `toggle_cwd` above, cloned before the closure) captures it per frame. Rust makes you say so explicitly with `move` and `.clone()`, which keeps the cost visible.

Components without their own state use `RenderOnce` with `#[derive(IntoElement)]`. The vendored `element.rs` recommends exactly that for building components out of the stock elements. This is closest to a Svelte snippet or a presentational component: props in, elements out, no identity in the entity table. The `chip(...)` helper in `pi_chat_gpui/src/widgets.rs` serves the role, called as `chip("pi-refresh", "↻", cx).on_click(...)`.

## Elements: div and its relatives

The stock elements live in `gpui/src/elements`: `div`, `text`, `img`, `svg`, `canvas`, `list`, `uniform_list`, `anchored`, `deferred`, `surface`, `animation`, `image_cache`. In practice you write `div()` constantly and the rest rarely. `div` takes Tailwind-flavoured builder methods, and anyone who has used utility CSS reads them at sight:

```rust
div()
    .id("park-deck")
    .h_full()
    .flex()
    .flex_row()
    .gap_1()
    .items_center()
    .overflow_x_scroll()
    .children(cards)
```

Layout is flexbox, computed by Taffy, the layout engine from the Dioxus project that the vendored `element.rs` names as GPUI's layout standard. Names carry over from CSS with small shifts: `flex_col()` for `flex-direction: column`, `justify_between()`, `px_2()`, `rounded(px(4.))`, `border_1()`. Colours come from theme structs as `Hsla` values, so `bg(theme.surface)` plays the role that `var(--surface)` plays in fractalstyler. Sizes have their own type, `Pixels`, built with `px(13.)`, so a length is a checked value and no CSS string.

Conditional rendering uses the `FluentBuilder` trait. `.when(selected, |this| this.bg(theme.surface))` is an `{#if}` that applies only a modification, and `.when(ix == 0, |this| this.child(...))` adds a child conditionally. Lists are `for` loops that fold children into a parent, as in `PiSessionsView::render`, which builds `list = list.child(...)` inside nested loops. For long lists, `uniform_list` and `list` virtualise, and pifracta's technical notes list a virtualized transcript with stick-to-latest as a shipped feature.

Interactivity attaches to elements the same way. `.id(...)` makes an element addressable and enables `.on_click`, `.hover`, `.cursor_pointer`, `.tooltip`, drag handling and scroll tracking. Elements that never need to react can stay anonymous, and the ones that do get an id first.

### Writing your own element

`div` covers nearly everything. When it does not, you implement `Element` directly and take over three phases: `request_layout` tells the layout engine what size you want, `prepaint` runs once bounds are known and computes everything you will draw, and `paint` draws it. The `modular` crate's `FractalElement` does this, because a docking tree with draggable dividers, drop previews and animated camera moves does not fit flexbox:

```rust
fn request_layout(&mut self, _id: Option<&GlobalElementId>, ..., window: &mut Window, cx: &mut App)
    -> (LayoutId, Self::RequestLayoutState)
{
    let style = Style { flex_grow: 1., flex_shrink: 1., flex_basis: relative(0.).into(),
        size: size(relative(1.).into(), relative(1.).into()), ..Style::default() };
    (window.request_layout(style, None, cx), ())
}
```

The element fills its parent and does its own geometry after that. State that must survive between frames lives in `window.with_element_state`, keyed by the element id, because the element value itself is dropped each frame. The file runs to 1,079 lines, and it is the only place in the crate where layout bypasses the engine. A Svelte developer will recognise the pattern from rendering to a `<canvas>`: take over a rectangle, draw into it by hand.

## Data flow: listeners, events, observers, globals

Svelte has props down, callbacks up, stores and context sideways. GPUI has the same four moves under different names.

Props down are constructor arguments and method calls. `PiSessionsView::new(chat: Entity<PiChatView>, cx)` receives its collaborator as an argument and keeps the handle.

Callbacks up inside one view use `cx.listener`. The closure `|this, event, window, cx|` has `this: &mut PiSessionsView` already bound, which is what makes the click handler at the top of this guide read so cleanly. It is `onclick={() => expanded = !expanded}`, with the component instance supplied for you.

Events between views use `EventEmitter`. `PiChatView` declares `impl EventEmitter<ChatViewEvent> for PiChatView {}`, where `ChatViewEvent` has variants `SessionChanged` and `OpenSettings`, and calls `cx.emit(ChatViewEvent::SessionChanged)` when a session changes. `PiSessionsView::new` subscribes with `cx.subscribe(&chat, |this, _, event: &ChatViewEvent, cx| { if let ChatViewEvent::SessionChanged = event { this.rescan(cx); } })`. The sessions list learns about the chat's state without the chat knowing the list exists. In Svelte 5 terms this is a callback prop turned inside out: the receiver registers from outside, and any number of receivers can listen.

A subscription is a value, and it cancels when dropped. That is why `PiSessionsView` carries `_subscriptions: Vec<Subscription>` as a field, and why the leading underscore is there: the struct must hold the handle for the subscription to live. Forget to store it, and unless you call `.detach()`, the subscription is gone before its first event. It is the same shape as returning a cleanup function from `$effect`, with the difference that storing the handle is your job.

`cx.observe(&entity, ...)` fires on every `notify` of another entity, the coarse tool when you only care that something changed.

Sideways data, the `setContext` role, belongs to globals. `PiTheme` implements the `Global` marker trait, `pi_chat_gpui::init` installs a theme with `cx.set_global(PiTheme::light())` if none exists, and any view reads it with `PiTheme::get(cx)`. The doc comment on the type tells hosts to install their own with `cx.set_global(PiTheme { .. })`. Compare that to Svelte's context: a global lives on the `App`, so it spans windows and lasts the process, which suits themes, settings and key bindings and suits little else.

## Async: tasks, weak entities and a thread boundary

GPUI has its own executors. `cx.spawn(async move |this, cx| { ... })` runs a future on the main thread. The closure receives a `WeakEntity` for the view that spawned it and an async context, and updates go through `this.update(cx, |view, cx| { ... })`, which returns an `Err` once the view is gone. `cx.background_spawn` runs work on a thread pool, and `cx.background_executor().timer(...)` is the sleep. All of them return a `Task<T>`.

A `Task` cancels when dropped, which is the rule that governs everything async in GPUI. `PiSessionsView` stores `scan: Task<()>` and assigns a new task on each `rescan`, so the earlier scan is cancelled when the new one replaces it. That is debounce and cancel-previous in one assignment. The scan itself waits 300 ms for pi to finish writing a session file, runs `scan_sessions` on the background pool, and posts the result back to the view, notifying only if the list actually changed (`if this.projects != projects`). Four lines of behaviour that would be an `AbortController` plus a timer plus a comparison in a Svelte `$effect`.

The sharper async lesson lives in `pi-chat/src/bridge.rs`. The pi process reports events from worker threads, and GPUI entities can only be touched from the main thread. The bridge is a `Mutex<Vec<ChatUpdate>>` queue that worker threads push into, plus a foreground task that wakes every 33 ms, swaps the queue out with `std::mem::take`, applies the updates to the view in one `update` call and notifies once. The comment on the module says why: "GPUI entities can only be touched on the main thread, so updates are queued and drained by a small foreground task." The batching matters as much as the thread hop. A streaming model can emit hundreds of deltas a second, and a notify per delta would redraw per delta. One drain every 33 ms bounds redraws near thirty a second. pifracta's technical notes describe the same idea at a different clock: "event drain on the ~90 ms heartbeat coalesces commits".

A related warning sits in a comment in `park_deck.rs`, above the click handler: do not go through an async context for the update, "the app is borrowed while the click is dispatched, so that update fails and the click is silently lost." Synchronous handlers receive `&mut App` and should use it. Async code is for waiting, and any update it makes must tolerate failure. The Rust compiler cannot see this one; the comment exists because the author lost a click.

## Focus, actions and keys

Keyboard handling has its own small system. A view implements `Focusable` by returning a `FocusHandle` created with `cx.focus_handle()`. The root element calls `.track_focus(&self.focus_handle)` and `.key_context("PiSessionsView")`. Actions are declared with the `actions!` macro, as in `text_input.rs`, and bound to keys with `cx.bind_keys([KeyBinding::new("backspace", Backspace, context), ...])`. When a key arrives, GPUI walks from the focused element up through the key contexts and runs the first matching binding.

For a Svelte developer this replaces `onkeydown` handlers with a declarative keymap that also serves menus and palettes. The pifracta technical notes list its current table: `cmd-p` opens a command palette in the global context, `enter` means submit in `Composer`, confirm in `Picker`, run in `AddMenu`, and the note records that the Picker is "registered after Composer" so that its bindings win. Context nesting with registration order as the tiebreaker is the part to learn early, since a binding that silently loses to another is the usual cause of a dead key.

## The same model, twice: the fractal crate

The `modular` module holds the GPUI side of the docking work from essay 9. Its README states the central principle, and the structure bears it out: the `fractal` crate has zero GUI dependencies and computes everything about the layout, and the `modular_workspace` crate binds that model to GPUI views. Dependencies in `fractal` are `anyhow`, `serde` and `serde_json`. The model is a `LayoutDocument` with `root`, `floating`, `hidden`, `views`, `navigation` and a monotonic `next_id`, serialisable by `serde`, with the same four regions as `modular-svelte`'s tree: stage, side, floating and hidden.

I copied the crate into a scratch directory and ran its tests. `cargo test` reports 99 passed, 0 failed, in 0.03 seconds. Eighty of them are scenario tests named by behaviour: 15 for navigation, 8 each for placement, floating and drag, 6 each for layout, hide and dock, 5 each for stage and small-panel scaling, 4 each for pin and the explorer, 2 for park, and one each for view ids, placement-beside and a performance check. The other 19 sit in the document (9), builder (7) and rules (3) modules, covering sanitising, JSON round trips and deterministic ids. The performance test builds 200 panels as 20 columns of 10, computes geometry for a 1920 by 1080 window, and in a release build asserts that a run takes under two milliseconds. I added a print to a scratch copy and measured it: 132 microseconds per run in release and 831 microseconds in debug. Two hundred panels is far past anything a human lays out, and the layout pass stays well under a frame.

That result is the argument for the split. The model lives where it can be tested in thirty milliseconds with no window, GPU or display server; the GPUI crate then needs only to translate geometry into elements and gestures into operations. The Svelte twin follows the same split with a different ceiling: its 21 tests run in 271 milliseconds and reach the model but not the mounted component, which essay 9 shows to be the part that broke. The GPUI layer has an interaction test file of its own, `fractal_interaction_tests.rs`, 453 lines, which I did not run.

Two facts about this module are worth stating plainly for anyone planning to reuse it. The workspace `Cargo.toml` lists only `crates/fractal` as a member. `modular_workspace` is a source layer that imports `crate::{ItemHandle, StatusItemView, Workspace, ...}` and the `ui` and `util` crates, which means it compiles inside a Zed-style workspace and does not stand alone. And `fractal` declares `GPL-3.0-or-later` where `modular-svelte` declares MIT. Both are choices the owner can make; a reader reusing either should know which they got.

## Bringing Svelte back: gpui-svelte

The reverse bridge is `@fractaldesign/gpui-svelte`. The package index lists it as published, with the description "GPU-accelerated native desktop UI runtime and compiler for Svelte 5 built on Zed's Rust GPUI engine with 86+ typed native components in a standalone N-API package". Its repository describes itself as experimental. The pieces, as the README lists them: the Svelte 5 compiler, a runtime engine that interprets compiled component output into a retained tree, a native Rust engine loaded as an N-API addon that hosts GPUI, a set of primitives (`Column`, `Row`, `Text`, `Button` and the rest) styled with a JavaScript `style` object, and a Vite plugin. A component looks like this:

```svelte
<script lang="ts">
  import { Column, Text, Button } from "@fractaldesign/gpui-svelte"
  let count = $state(0)
</script>

<Column style={{ padding: 24, gap: 12, alignItems: "center" }}>
  <Text style={{ fontSize: 24 }}>{count}</Text>
  <Button onClick={() => count++}>
    <Text>Increment</Text>
  </Button>
</Column>
```

What is happening underneath is the inverse of everything above. Svelte owns state and reactivity; the native side owns drawing; the retained tree in between stands in for the throwaway element tree GPUI normally rebuilds. That choice gives Svelte developers a familiar authoring model and costs the cross-language hop on every update, a trade this guide cannot measure, since the package's source sits outside this monorepo. The repository, when I read it, showed 4 commits, a prebuilt binary for darwin-arm64 and development, desktop and build commands still marked TODO.

The package also states its provenance: it is a modified distribution of `countradooku/gpui-native`, narrowed to Svelte 5, with the upstream projects credited in a provenance note and an Apache-2.0 licence.

[Amrit: please say which parts of gpui-svelte are your own work and which come from gpui-native, and whether the 86 components are all inherited or partly yours. This guide credits gpui-native for the base and needs your account of the rest. Please also say where the source lives if it should be part of this monorepo.]

## Teaching agents the same map

Everything above took several thousand words to explain to a person. A coding agent needs the same map in a form it can load selectively, and `mcp/gpuiskills-mcp` is the monorepo's answer. Its README describes a server that routes a task sentence to skills: `route_task("debounce a search box and update the list")` returns a playbook, the skills to load and the rule files to open first, and `get_skill("gpui-async")` returns where the skill fits, its rules ranked by impact, and the guide. The directory of skills includes `gpui-entities`, `gpui-elements`, `gpui-actions`, `gpui-async`, `gpui-styling`, `gpui-testing` and `gpui-troubleshooting` among others, fourteen in the served library. The README gives the design reason for keeping them out of the plugin's native skills folder: hosts load everything under `skills/` into context, so the corpus lives in `library/`, so each task loads only the skills it needs.

The sections of this guide correspond to those skills closely enough that a human could use the server as a reading list.

## Where a Svelte developer trips

Four habits carry over badly. The first is expecting reactivity: in GPUI a mutation that is not followed by `cx.notify()` changes data and leaves the screen alone. The second is dropping handles: a `Subscription` or `Task` stored nowhere is cancelled at once, so the listener never hears an event and the scan never completes. The third is calling back into the app from the wrong context, which is the lost-click lesson from `park_deck.rs`. The fourth is treating `render` as the place to compute: it runs every time the view draws, and anything expensive belongs in a field updated by a handler.

Four habits carry over well. Keep the document apart from the view, since the `fractal` crate's 99 tests run before a window could open. Treat props as constructor arguments and events as `EventEmitter` variants. Let one coalescing task own the thread boundary. And give every interactive element an id before attaching handlers.

The click handler at the top set expanded state and called `cx.notify()`. Everything else in the framework, from entities to elements to the 33 ms pump in `bridge.rs`, is a consequence of making that one call yours to write.
