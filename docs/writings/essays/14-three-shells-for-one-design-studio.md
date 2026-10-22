---
title: "Three shells for one design studio: Zig, Swift and Tauri compared"
dek: "A 386 KB Zig binary, a 42 MB Swift app and a Rust framework all end up putting the same WebKit view on screen. What differs is who starts the server, who owns the window, and who pays when the page needs the operating system."
kind: Review
projects: sveltable (apps), svelte-surface (apps), kramana (apps), pandacode-main (apps)
status: sveltable - Zig and Objective-C shell builds to 386,816 bytes, backend and Vite still run as separate Node processes; svelte-surface - Swift shell with bundled Node, packaged as a 42 MB dmg; kramana - unmodified Tauri 2 template, debug build only on disk; pandacode - Tauri 2 app at v0.3.5, no release bundle on disk. Launch times were not measured (see the note on method).
date: 2026-10-21
---

# Three shells for one design studio: Zig, Swift and Tauri compared

Here is the entire Zig half of the sveltable desktop shell:

```zig
const std = @import("std");

extern fn launch_native_window(url: [*:0]const u8) void;

pub fn main() !void {
    std.debug.print("🚀 Sveltable Native Shell booting (Zig)...\n", .{});
    const app_url = "http://localhost:5193";
    launch_native_window(app_url);
}
```

Nine lines. It prints a banner, names a URL and hands both to a function that lives in an Objective-C file next door. The Zig contributes a build system and a `main`. Every decision about windows, web views and child processes sits in `window.m`, 135 lines of Cocoa that any Mac developer from 2012 would recognise. The compiled result, `sveltable-app`, is 386,816 bytes, which is 377.75 KiB. The README calls this a "Zig + WebKit" shell, and the label undersells what is going on: WebKit is the web view, Objective-C is the glue, and Zig is the compiler driver that links them.

I read four shells this week: that one, the Swift shell inside svelte-surface, the Tauri 2 template in kramana, and the Tauri 2 application in pandacode. The brief for this essay asked for binary size, launch time, webview behaviour and developer cost. I can give plain numbers for two of those and a reading of the source for the other two, and the gap between the two kinds of answer is itself the main finding. Launch time, the number everyone asks for first, I could not measure, and I will say exactly why before the end of the first section.

## What I measured, and what I could not

The machine that runs my tools is a Linux VM on arm64. It can read your files and compile Rust, but it cannot execute a Mach-O binary, and the shells in question link Cocoa and WebKit. So the tables below carry byte counts from the files on your disk, line counts from the sources, and arithmetic on the code paths. Nothing in them is a stopwatch reading. Where I say a shell shows a window quickly or slowly, I am describing the order of events in its code, and you can turn that into a number in ten minutes with a screen recording or `log stream` timestamps. I will point out where to put the probes.

The on-disk facts first.

| Shell | Language | Shell source | Artifact on disk | What the artifact needs at run time |
|---|---|---|---|---|
| sveltable | Zig + Objective-C | 9 + 135 lines | `sveltable-app`, 386,816 bytes | Node, npm, the repo checkout, ports 4320 and 5193 |
| svelte-surface | Swift | 429 + 24 lines | `Surface.dmg`, 43,984,873 bytes (41.9 MiB) | nothing, if Node was bundled |
| kramana | Rust, Tauri 2 | 20 lines | no release build; debug `kramana` is 29,875,208 bytes | nothing |
| pandacode | Rust, Tauri 2 | 78,443 lines in 141 files (the whole app) | no release bundle on disk | nothing |

Two of those rows need footnotes. Kramana has a 2.1 GB `target/debug` directory, of which the executable is 28.5 MiB and a static library is 311,560,152 bytes. A debug build says nothing about what ships, and the manifest already asks for a release profile with `lto = true`, `opt-level = 3`, `panic = "abort"` and `strip = true`, so the real artifact will be a fraction of that. But nobody has produced one on this disk, and I will not guess its size. The dmg in svelte-surface was built on the 11th of October, in the same minute as a 48,568,612-byte `node-v22.12.0-darwin-arm64.tar.gz` sitting beside it, and `make-native-app.ts` downloads exactly that tarball unless you pass `--no-node`. I did not mount the dmg, so "Node is inside" is an inference from the build script and the sizes. It is a strong one. A Swift executable that drives a web view does not weigh 42 MB.

## The shell is the small part

Put the first two rows next to each other and the instinct is to say Zig wins by a factor of 114 (43,984,873 divided by 386,816 is 113.7). Resist the instinct, because the two numbers measure different things. Sveltable's 386 KB is a window. Surface's 42 MB is a window plus a JavaScript runtime plus the whole server, ready to run on a laptop with no developer tools installed.

Sveltable's shell cannot stand on its own. Open `window.m` and look at what `applicationDidFinishLaunching` does before it draws anything. It checks whether port 4320 accepts a connection, and if not, launches `/usr/bin/env node server/app-dist/server.mjs --no-open --port 4320`. It checks port 5193, and if that is free, launches `/usr/bin/env npm --prefix frontend run dev`. The window then loads `http://localhost:5193`, which is a Vite development server. The 386 KB binary is the visible tip of a stack that includes Node, npm, a `node_modules` tree and a source checkout, all of which must exist on the machine and all of which must be found relative to the directory the shell was started from. The paths are relative. Start the app from anywhere but the repository root and the backend launch fails with a log line and the window sits there.

Run that stack in your head from a Dock icon. A GUI application started by Finder or the Dock inherits a minimal `PATH`, typically `/usr/bin:/bin:/usr/sbin:/sbin`. `/usr/bin/env node` then finds nothing if Node came from Homebrew, nvm, Volta or fnm. From a terminal, via `npm run dev`, the shell inherits your interactive `PATH` and works. This is the reason the README says to launch it from the terminal, and the reason the 386 KB shell is a development tool that happens to have a window.

Now read the same stage in the Swift shell. `findNode()` in `main.swift` checks, in order, an override variable, the bundled `Resources/node/bin/node`, `/opt/homebrew/bin`, `/usr/local/bin`, Volta, a local bin, fnm, every nvm version newest first, and finally asks the login shell with `zsh -lc "command -v node"`. Each candidate must also pass `nodeWorks()`, which runs it with a one-line script that exits non-zero below Node 18. Then it composes a `PATH` for the child that begins with the directory of the chosen Node binary. That is about 30 lines devoted to a problem that sveltable's two lines of `/usr/bin/env` ignore. The Swift author discovered that an app which spawns a runtime has to hunt for the runtime, and built the hunt.

The Swift shell also picks a free port by binding port 0 and reading back what the kernel assigned (`freePort()`), where sveltable hard-codes 4320 and 5193. If another program already listens on 5193, sveltable's `isPortInUse` says "already running" and points the web view at whatever answers. It does not check who answered.

So the right question about size is how much runtime the shell drags with it, and the answer depends on where the backend logic lives. Put it in Node and the shell is small while the package is large. Put it in Rust, inside the shell process, and the package is one executable. That is the Tauri bet, and pandacode shows the price of taking it fully: 78,443 lines of Rust across 141 files in `src-tauri/src`, with `rusqlite` (bundled SQLite), `portable-pty` for terminals, `tokio`, `reqwest`, and twenty-odd other direct dependencies. Pandacode's `src` directory holds about 22,500 lines of TypeScript beside it. The Rust side is more than three times the frontend. Nobody would call that a shell. It is the application, wearing a web view as a face.

## Three ways to get the same window

All four shells show a WKWebView on macOS. Tauri uses the system web view on every platform, and on a Mac that is WebKit. So the page-level behaviour is identical across the set: the same CSS support, the same `-webkit-` quirks, the same Safari-version-tied feature set that moves with the operating system rather than with your release. A designer who learns that a layout works in one shell can trust it in the other three. That is a real simplification and it comes free.

What the shells disagree about is chrome. Compare how each one gets the floating traffic lights over a dark content area.

Sveltable does it in Cocoa: a style mask including `NSWindowStyleMaskFullSizeContentView`, `titlebarAppearsTransparent = YES`, `titleVisibility = NSWindowTitleHidden`, `movableByWindowBackground = YES`. Seven lines.

Pandacode does it in JSON: `"titleBarStyle": "Overlay"`, `"hiddenTitle": true`, and `"trafficLightPosition": {"x": 14, "y": 29.5}`. Three keys. The position control is something the Cocoa version above does not offer without extra work on the standard window buttons, and it is a good example of what a framework buys: someone already wrote the awkward part. There is one catch, visible in the neighbouring file `tauri.macos.conf.json`. A transparent window needs `"transparent": true` and, in the main config, `"macOSPrivateApi": true`, with the matching `macos-private-api` feature in `Cargo.toml`. As I read Tauri's documentation, that switch uses a private macOS API, which matters the day anyone considers the Mac App Store. Sveltable and Surface, speaking to AppKit directly, never meet the question.

Surface does the chrome in Swift but adds things the other two cannot: a native menu bar with ⌘S, ⌘Z, ⌘O and ⌘Q, a `WKScriptMessageHandler` named `surface` through which the page can ask for a native `NSOpenPanel` folder picker, and a `DropWebView` subclass that registers for file URLs so dragging a project folder onto the window opens it. The page talks to the shell with `webkit.messageHandlers.surface.postMessage({type:'pickFolder'})`. This is the capability a design studio needs first. A studio opens projects, and a browser tab cannot hand a page a real folder path. In Surface the native picker is 20 lines.

Sveltable has none of that. Reading `window.m` end to end, it never builds a main menu. A Cocoa application without a main menu has no ⌘Q, and the standard Edit menu items that WebKit relies on for ⌘C and ⌘V in text fields are missing too. I could not run it to confirm, so take this as a prediction from the source: copy and paste in the studio's text fields would fail until a menu is added, which is a ten-minute fix and a strong example of why the "shell" in a shell is never quite empty. The things people call native feel, menus and file pickers and drag and drop, are all there to be written, whichever language you pick.

Tauri covers the same ground with commands and plugins. Kramana's whole backend is the template's `greet` command, fourteen lines. Pandacode adds `tauri-plugin-dialog` for pickers and `tauri-plugin-global-shortcut`, plus an updater plugin. Its content security policy ends with `connect-src ipc: http://ipc.localhost`, which names the transport Tauri uses between page and Rust. The page calls `invoke`, Rust runs the command and returns JSON. Surface's equivalent is a single message type, because most of Surface's logic lives in the server it talks to over HTTP.

Then there is the case where the framework runs out. Pandacode wants screenshots of the web view for its agents. In `browser.rs` it asks Tauri for the platform handle, casts the raw pointer to `objc2_web_kit::WKWebView`, and calls `WKSnapshotConfiguration` itself. A comment in the source reads "WKWebView captures only its visible viewport. Bound output to avoid huge agent images." Elsewhere it reaches `NSView`, `NSVisualEffectView` and `NSGlassEffectView` through `objc2-app-kit`. The `Cargo.toml` carries a whole `[target.'cfg(target_os = "macos")'.dependencies]` block for this. So when pandacode needs a native feature, it writes what is effectively sveltable's `window.m` again, in Rust, with `unsafe`. Tauri does not remove Objective-C from the picture. It moves the boundary, and past the boundary you are writing the same Cocoa calls through a wrapper crate.

## How each shell starts

The sequence of events decides how launch feels, so here it is, shell by shell, with the delays that the code itself contains.

Sveltable opens its window first, loads the URL at once, and relies on `didFailProvisionalNavigation` to retry every 0.25 seconds. There is no cap and no error page. The user sees an empty window until Vite is listening, and if Vite never starts, the user sees an empty window forever while the shell issues four failed requests a second. The advantage is that the window appears with essentially no delay. The cost is the first impression: blank, then the page.

Surface also opens its window first, but loads an inline HTML splash that says "Starting…" on a dark background. Then it starts the Node child, scans the child's output for `http://localhost:<port>/`, and only then begins polling `<url>/api/app` with a two-second request timeout. The delay between polls is `min(0.1 × (attempt + 1), 1.0)` seconds across 100 attempts. Summing that gives 95.5 seconds of patience before the shell gives up (4.5 seconds for the first nine attempts and 91 for the remaining ninety-one), plus the request timeouts. The failure path is designed: the splash turns red, prints the log path `~/Library/Logs/surface.log`, and offers a Retry button wired to `retry()`. If the server dies, `terminationHandler` reports the exit status. Shutdown sends SIGTERM, polls for three seconds, then SIGKILL. The child receives `SURFACE_PARENT_PID`, presumably so that the server can notice if the shell dies without cleanup (I did not read the server side).

Where do the probes go for a real number? In Surface, three timestamps already exist in the log: `server started with …`, `loading …`, `page loaded`. The difference between the first and the last is the launch-to-interactive time, and you get it by opening the app and reading one file. For sveltable, there is no log; add an `NSLog` at `applicationDidFinishLaunching` and one in `webView:didFinishNavigation:`. For Tauri, `RUST_LOG` plus a `performance.now()` print in the first frontend script gives the same two points.

Sveltable's shutdown deserves a comment. `windowWillClose:` terminates the two `NSTask` children if they are running. `npm run dev` forks Vite as a grandchild, and `terminate` sends SIGTERM to the process it launched. Whether Vite exits with npm depends on npm's signal forwarding, which I did not test. Quitting by any route that skips `windowWillClose:`, ⌘Q included once a menu exists, leaves both children running. The next launch then reports "already running" and silently reuses stale processes. This is an ordinary problem for a shell that owns children, and Surface's parent-PID variable exists to solve it.

Tauri starts a different way. There is no server to wait for. With `frontendDist` set (`../build` in kramana, `../dist` in pandacode) the static bundle ships inside the executable and loads through Tauri's custom protocol, so first paint depends on the web view initialising and the bundle parsing, and the Rust `setup` code running before the window shows. For kramana that is nothing. For pandacode it could be a lot, since the app carries SQLite storage, a secret store, provider settings, and a `storage.rs` that alone runs to 3,490 lines. I did not trace which of that runs before the window shows. Whether the 78,000 lines hold up the first frame or hang off background tasks is exactly the thing a stopwatch answers, and I would put the probes there before anything else. A Tauri app that does heavy work on the main thread at start feels slower than a Swift shell that merely waits for Node.

## Developer cost

Count what a person must hold in their head to maintain each shell.

Sveltable needs `zig` and Xcode's command-line frameworks. The build is one command, `zig build-exe desktop/main.zig desktop/window.m -framework Cocoa -framework WebKit -lc -O ReleaseFast`, and it completes in seconds. The author reads Zig for nine lines and Objective-C for the rest. The language that does the work is the oldest one in the stack, and the one a new contributor is least likely to know. The cost of Zig here is a second toolchain for a file that only forwards a string.

Surface needs `swiftc`. The packaging script `make-native-app.ts` compiles for arm64, tries x86_64 and joins them with `lipo` when both succeed, assembles `Contents/Resources`, downloads Node, copies the server and its two runtime dependencies, and calls `hdiutil` for the dmg. The first line of the script that matters is `if (process.platform !== 'darwin') { console.error('macOS only'); process.exit(1) }`. The whole pipeline is a macOS pipeline, and I count that as an accurate statement of the product. The shell is 429 lines of readable Swift written by someone who plainly expected to maintain it, with comments on every failure mode.

Tauri needs the Rust toolchain, Node for the frontend, and on Linux the WebKitGTK development packages. (This container lacks them, which is why I could not build kramana here to get a real release size. `pkg-config` reports `webkit2gtk-4.1` missing.) In exchange for that, a single `Cargo.toml` can carry Windows and Linux sections, and pandacode's does, with `webview2-com` and `windows` crates for one and `webkit2gtk` for the other. The comment above them says it directly: "These use the platform webview already required by Tauri; none enters the Mac build." Of the four shells, only Tauri can ship the same studio to a Windows designer. If your audience includes anyone outside macOS, Zig plus Objective-C and Swift are out by construction, and the discussion ends there. Disk is the other cost. Kramana's 20 lines of Rust produced 2.1 GB of build cache. A twenty-line project that holds 2.1 GB of debug cache says plenty about the disk a Tauri developer budgets.

Line counts tell the same story from the other side. Sveltable's shell is 144 lines. Surface's is 453. Kramana's is 20. Pandacode's is 78,443, and it is the only entry where the number has stopped meaning "shell". The fair reading is that Tauri scales with ambition. The template costs almost nothing to start, and the moment you need a terminal, a database, a secret store and an updater, the Rust side grows to the size of the product, because that is where Tauri invites you to put the work.

## Which shell for which studio

Take the use case in front of me, a design studio that edits Svelte projects. It has to open folders from disk, write files back, run a dev server for a live preview, and hold a long-lived session across a day of work. Four requirements fall out of that.

It needs a real folder picker and drag and drop. Surface has both and the other three can add them; Surface proves the cost is small.

It needs to run a project's own dev server, which means it needs Node. That points at the shell that already owns a Node process. Surface does this with the most care, including bundling a known version so the studio does not depend on whatever the designer's machine has. A Tauri studio can spawn Node as a sidecar or find it on the `PATH`, and then inherits the same search problem Surface solved. Rust does not remove the need for Node here, because the project being edited is a Node project.

It needs the shell to keep children alive and clean them up. Surface has the parent-PID handshake and the SIGTERM-then-SIGKILL sequence. Sveltable has `windowWillClose:`.

It needs a decision on platform. If the studio is a Mac product, the Swift shell wins on every axis I could read: smaller than its failure handling suggests, native menus, a clean bridge, no cross-platform tax. If the studio has to run on Windows, Tauri is the only candidate in the set, and pandacode is the useful reference for what that costs.

Sveltable's Zig shell therefore reads best as an experiment, and a successful one. It shows that the web-view shell is small enough to fit on a page, which is why the Swift shell can be trusted: you can audit all of it in one sitting. The 386 KB figure shows how little code the window needs. It cannot be a distribution size, because the thing it launches is a pair of dev servers.

## What to measure next

The cheapest useful experiment has three steps. Build each shell in release mode on the Mac. Record the time from process start to the first `didFinish`, using the three log lines Surface already writes and two `NSLog` calls added to each of the others, over ten cold launches and ten warm ones. Then record the resident memory after a minute of idle using Activity Monitor or `ps`. The size column in my table will then grow a release-build number for kramana and pandacode, and the launch column will have a number in it. I expect Surface's time to be dominated by Node boot, sveltable's by Vite, and the Tauri pair's by whatever their `setup` hooks do before the window shows. I hold those as predictions, and the stopwatch is allowed to overrule all three.

[Amrit: the README for sveltable says "instant launch" and "hardware-accelerated WKWebView". I could not find a measurement behind either. If you have one, I will cite it; otherwise I would drop the first phrase. Also, is the 42 MB `Surface.dmg` from the 11th of October still the current build? The shell source has the same modification date, but the server bundle inside it may have moved on.]

## What to take from it

Compare shells by what they carry, and the byte counts mislead until you do. A 386 KB binary that needs Node, npm and a source tree weighs more on the user's machine than a 42 MB app that needs nothing. A 20-line Tauri template says nothing about a 78,000-line Tauri product. The web view is the same WebKit in all four, so the real differences are lifecycle, bridge and platform reach: who starts the server and how they find the runtime, how the page asks for a folder, and whether Windows is on the list. For a Mac design studio that edits Svelte projects, the Swift shell's four hundred careful lines buy the most. The day the studio needs a second operating system, the Zig file goes in the bin, the Swift file becomes a reference, and pandacode's `Cargo.toml` becomes the map.
