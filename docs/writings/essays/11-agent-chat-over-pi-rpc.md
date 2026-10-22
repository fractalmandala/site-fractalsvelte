---
title: "Adding an agent chat to any native app over pi's RPC mode"
dek: "A child process, a stream of JSON lines, and a reducer that folds the stream into a transcript. The pieces of pi-chat, run and probed, including one safety default that fails open."
kind: Guide
projects: pi-chat (modules), fracoder2 (apps, crates/pi_agent), pifracta (apps, pifracta-rpc and pifracta-pi)
status: pi-chat - module, pi_chat_core v0.1.0 (MIT, serde and serde_json only, 22 Rust tests, 60 Node tests for three bundled extensions) plus a GPUI reference UI; fracoder2 and pifracta carry their own integrations of the same protocol
date: 2026-10-21
---

# Adding an agent chat to any native app over pi's RPC mode

A hundred thousand streamed text deltas fold into one assistant message in 52 milliseconds. That figure comes from `pi_chat_core` compiled in release mode, parsing each of 100,000 JSON lines and applying it to the session state: 515 nanoseconds per record, half a megabyte of accumulated text at the end. A model streams at hundreds of tokens a second. The arithmetic of a chat transcript, in other words, is the cheapest part of putting an agent into an application. Everything that makes the job hard sits around that arithmetic: a child process that can die, a stream that arrives on the wrong thread, a permission model that must hold when files go missing, and a user interface that must stay alive while all of it happens.

`pi-chat` is the module in this monorepo that solves those around-the-edges problems once. Its README states the division of labour in two sentences. The pi coding agent (pi.dev, a third-party project) does the agent work: models, tools, sessions, MCP. The module runs `pi --mode rpc` as a child process, turns its JSONL event stream into a transcript, and gives you the UI around it. This guide walks through the protocol, the reducer, the thread boundary, the permission layer and the three hosts that embed it, with the code run wherever it could be.

## Why a child process

An agent runtime brings a lot of baggage: provider authentication, model catalogues, tool execution, context compaction, session files, MCP servers, extension loading. A native app that links all of that into its own process inherits the release cycle of every part. A child process turns the whole runtime into a dependency with one narrow interface, a pair of pipes. The host starts `pi --mode rpc` with the project folder as the working directory, writes commands on stdin, and reads events on stdout. Closing stdin is the orderly shutdown.

The module's own architecture document lists what this buys. Sessions created in one host appear in the others and in the pi command line, because they all read and write pi's directory (`~/.pi/agent/sessions/<slug>/*.jsonl`). Providers and credentials sit in pi's `models.json` and `auth.json`. MCP servers live in `mcp.json`. The host owns very little state of its own: three small mode files and a settings file. A user who signs in once through `pi` and `/login` is signed in everywhere.

The price is that the child can die, and the host has to treat that as a normal state. The architecture makes it one: `Status` is `Starting`, `Idle`, `Running` or `Stopped(String)`, and a failed start or an exit always surfaces as `Stopped(reason)` with a restart path. When stdout closes, the session becomes `Stopped("pi exited: <stderr tail>")`, where the tail is the last 4 KB of stderr kept by a dedicated thread. The words in that message come from pi itself, which is why they are usually useful.

## The wire: one JSON object per line, split on LF only

`docs/PROTOCOL.md` fits on one page, and the framing section is four lines. One JSON object per line, terminated by LF, trailing CR stripped. Split on LF only, because U+2028 and U+2029 are legal inside JSON strings. Standard output carries protocol records and nothing else, with diagnostics going to stderr. The reader must drain stdout continuously.

The third rule deserves a test, because a rule written as a warning can drift into folklore. The document says Node's `readline` is unsafe for this protocol. I put a literal U+2028 inside a text delta and read the stream two ways on Node 22.22.0. `readline` returned two lines and both parsed. A plain split on `"\n"` returned two lines and both parsed. On that Node version the warning did not reproduce.

The same experiment in Python is another story. `str.splitlines()` splits on U+2028, so the stream with one embedded separator came back as three lines, and two of them failed `json.loads`. Splitting on `"\n"` gave two lines that both parsed. The rule survives: any reader that uses a Unicode-aware line splitter corrupts records, and Python's standard idiom for reading lines is one of them. The implementation in `client.rs` reads bytes and splits on LF, which is correct in every host language. The sentence in the documentation would be sharper if it named Python or older runtimes and not Node in general.

The protocol itself is two tables. Commands go out on stdin: `get_state`, `get_available_models`, `get_messages`, `get_session_stats`, `prompt`, `abort`, `new_session`, `switch_session`, `set_model`, `set_thinking_level`, a handful of live settings, and `extension_ui_response`. Each command gets back a record `{"type":"response","id","command","success","data"|"error"}`. Events come in on stdout: `agent_start`, `message_start`, `message_update` with typed sub-events (`text_delta`, `thinking_delta`, `toolcall_start`, `toolcall_end`), `message_end`, `tool_execution_start/update/end`, `queue_update`, `agent_settled`, and the extension UI requests. The document's last line on events is the one that keeps the system upgradable: "Unknown records are ignored." I confirmed that in the Rust types by parsing `{"type":"brand_new_event","x":1}` into a `PiRecord`. It parses, because the record enums carry `#[serde(other)]` fallback variants, so a newer pi that adds an event does not break an older host.

## Correlating replies

Commands and events share a channel, so replies need identity. `PiProcess::request` stamps each command with an id of the form `pi-chat-N`, keeps a table of pending ids mapped to one-shot channels, and routes a response record to its channel by id. Everything without a matching id goes to the record stream. The caller receives a `Receiver<Result<Value>>` and can wait with a timeout (`request_blocking`) or hand the receiver to a short-lived thread. Inside `PiProcess` two threads run: one reads stdout and dispatches, one reads stderr into the bounded tail. `PiChat` adds a start thread and short-lived per-request reply threads on top.

The threading is plain `std::thread` with `mpsc` and mutexes. The crate's doc comment lists its dependencies as `serde` and `serde_json` only, and adds "No async runtime, no GUI." That constraint is what lets the same engine drive a GPUI app, a Zed fork, a terminal program, and with a thin layer a Tauri backend.

## The reducer: a transcript is a fold

`ChatSession` in `session.rs` is the centre of the module, and its design comment is the best paragraph in the docs: pure data plus a reducer, with `apply(PiRecord)` for every event pi emits and `handle_reply(Reply, Result<Value>)` for every command response. Both return `Effects { events, requests }`. It never does I/O. The unit tests feed it literal JSON lines.

The transcript shape is small:

```
Entry::User(String)
Entry::Assistant { blocks: BTreeMap<contentIndex, Block>, error }
    Block::Text(markdown) | Block::Thinking(text) | Block::Tool(tool_call_id)
Entry::Notice(Info | Warning | Error, String)
```

The choice that matters is the map key. Blocks are keyed by pi's `contentIndex`, so a delta lands in the right block even when text, thinking and tool calls interleave. I checked that with a four-record stream: a thinking delta at index 0, a text delta at index 1, a tool call starting at index 2, and a second text delta at index 1. The session's blocks came out as `{0: Thinking("plan"), 1: Text("Hello"), 2: Tool("c1")}`. A reducer that appended to "the last block" would have produced a different transcript, with "Hel" and "lo" split around the tool call.

Two more rules complete the model. `message_end` replaces the streamed partial with the authoritative final message, so any drift in the deltas is repaired at the end of each turn. And tool status comes from the `tool_execution_*` events, with `toolResult` messages as the fallback when a transcript is rebuilt from history by `get_messages`.

The test in the repository that exercises all of this is short and readable:

```rust
let effects = feed(&mut session, &[
    r#"{"type":"agent_start"}"#,
    r#"{"type":"message_start","message":{"role":"user","content":"hi","timestamp":1}}"#,
    r#"{"type":"message_start","message":{"role":"assistant","content":[]}}"#,
    r#"{"type":"message_update","assistantMessageEvent":{"type":"text_delta","contentIndex":0,"delta":"Hel"}}"#,
    // ... tool call, message_end, tool_execution_end, agent_settled
]);
assert_eq!(assistant.blocks.get(&0), Some(&Block::Text("Hello".into())));
```

Because the input is a recorded stream and the output is a value, the same lines become a regression test whenever a bug appears in the field. Capture the offending stream, paste it into a test, fix the reducer. I ran the crate's suite: 22 tests pass in the Rust core, covering the session reducer, settings round trips, and the store functions that read pi's session and provider files.

## Throughput and the thread boundary

The 52-millisecond figure at the top of this guide shows that parsing and reducing keep far ahead of the model. The remaining cost is rendering. `PiChat` calls its host callback after every change, from a worker thread, and the architecture document says what hosts must do: marshal to the UI thread. Hosts that notify their view once per delta redraw hundreds of times a second for no benefit.

`pi_chat_gpui/src/bridge.rs` shows the answer, and essay 10 in this series reads it line by line: worker threads push `ChatUpdate` values into a mutex-guarded vector, and a foreground task wakes every 33 milliseconds, takes the whole batch, applies it, and notifies once. pifracta chose a different clock for the same idea, an event drain on a roughly 90 millisecond heartbeat that coalesces commits, and its technical notes mark an explicit rate-limited streaming pipeline as unfinished work. Both implementations agree on the rule. The reducer runs at wire speed; the screen updates at a human speed; a timer sits between them.

## Sending: steer, follow-up and the composer

Sending a prompt while the agent is working is the one place where the protocol asks the UI to make a decision. The `prompt` command takes an optional `streamingBehavior`, `"steer"` or `"followUp"`, and the field is required while a run is in progress. A steer message interrupts the current line of work with new guidance, and a follow-up waits its turn. The module turns the choice into two settings, an `enter_while_running` behaviour for plain Enter and an alternate key for the other. The test `prompt_while_running_uses_the_configured_behavior` builds both commands from one session and checks the wire output: the same text goes out as `"steer"` with the default, and as `"followUp"` with the alternate send.

Around the text field sit the pieces a user expects: image attachments encoded as base64 with a MIME type in the `images` array, slash-command and file autocomplete, a model picker fed by `get_available_models`, thinking levels fed by `get_available_thinking_levels`, and a context-usage readout fed by `get_session_stats`. Each is a request whose reply goes through `handle_reply`, which is why the session can be tested without a process.

## Extensions as the policy layer

The most interesting design decision in the module concerns where policy lives. Permissions, plan-versus-build workflows and automatic session titles are all implemented as pi extensions, JavaScript files that pi loads with `--extension`, bundled into the Rust binary with `include_str!` and rewritten to the state directory only when their content changes. The host communicates with them through small JSON files that the extensions re-read on every hook: `access.json`, `workflow.json` and `auto-title.json`. Changing the access mode in the settings page rewrites a file, and the next tool call in a running session sees it, with no restart and no new RPC.

The guard extension is the clearest example. Its policy module is pure and offline-testable: given a mode (`supervised`, `auto-accept-edits` or `full-access`), a tool name and an allowlist, `decide()` answers `"allow"` or `"ask"`. Tools are classified into `read`, `edit`, `exec`, `mcp` and `other`. When the answer is `"ask"`, the extension calls pi's `ctx.ui.select` with a title that starts with the marker `[pi-chat-guard] ` followed by the tool name, a tab and a one-line summary. The host recognises the marker and renders an inline approval bar with three options: Allow once, Always allow this tool, Deny. The `extension_ui_request` record carries the dialog, and `extension_ui_response` carries the answer. No new protocol was invented; policy rides on the extension UI channel that pi already has.

The pairing between languages is tested from both sides. A Rust test, `access_ids_match_the_guard_extension`, reads `policy.js` with `include_str!` and asserts that every wire name of the Rust `AccessMode` enum appears in the JavaScript source. Node's own `--test` runs 21 tests for the guard, 22 for the title extension and 17 for the workflow extension, and all 60 pass. For a string contract between two languages that ships in one binary, a test that reads the other side's source is cheap and effective.

### What the guard does on bad input

Pure policy functions are easy to probe, so I probed them. The module's Rust default for `access_mode` is `AccessMode::FullAccess`, and the JavaScript `DEFAULT_MODE` is `"full-access"` as well. The two defaults agree. The behaviour that follows is worth stating clearly. With the mode file corrupted, missing or naming an unknown mode, `readMode` and `normalizeMode` return `"full-access"`, and `decide` then allows `bash`. A user who selected Supervised and then loses `access.json` to a bad write or a disk fault silently gets the most permissive mode. The comment on `normalizeMode` says "Unknown values never allow more than intended", which holds only when full access is the intention. The module writes its files by temp file and rename, which makes a torn read unlikely, and the reasonable fix is cheap: fall back to the strictest mode when the file is unreadable, and keep full access as the first-run default that the settings page writes explicitly.

Two classification choices also reward a second look. `webfetch` sits in the read set, so under Supervised it is allowed without a prompt. A fetch moves data in both directions, since the URL can carry what the model chooses to put in it. And "Always allow this tool" records the tool name, not the call. After the user allows `bash` once with the always option, `decide("supervised", "bash", ["bash"])` returns `"allow"` for every future shell command in that mode. Both choices suit a trusted-project workflow. pifracta's technical notes say of its equivalent that tool approval is a guard and "not a sandbox", and the same sentence belongs in this module's README.

The workflow extension applies the same pattern to Plan and Ask modes. It removes `edit` and `write` from the tool list, gates `bash` through a read-only allowlist, and injects hidden guidance asking for a numbered plan, or for an answer only. Build mode leaves everything alone.

## The sessions browser and shared files

Sessions are files, and the sessions view is a scan. `store::scan_sessions` reads each `.jsonl` file's first line for the working directory, the latest `session_info` entry for the name, and the first user message for a fallback title, and groups the results by project. Opening a session passes `--session <file>` at start or `switch_session` on a live process. The view shown in essay 10 rescans 300 milliseconds after a change, because pi writes entries just after reporting them.

Everything the module writes into pi's directory goes through a temp file and a rename, and unrelated keys are preserved. `sync_providers` upserts the providers the host manages into `models.json` and leaves the rest untouched, and a test named `sync_providers_upserts_and_keeps_other_fields` pins that behaviour. API keys are written as `{type: "api_key", key}` with mode 0600, and the module reads only the `type` of existing credentials, never the secret. These rules respect the fact that the host shares files with the pi command line and with other hosts. A user who edits `models.json` by hand should find their entries intact after the app runs.

## Three hosts, one protocol

The same protocol has three implementations in the monorepo, which is evidence both of its fit and of a duplication cost.

`modules/pi-chat` is the reusable one. The core is 3,391 lines of Rust across eleven files, and the GPUI reference UI is 3,420 more, with the views, text input, theme and widgets.

`apps/fracoder2` embeds the protocol as a Zed-fork panel. Its integration lives in `reference/gram-pi-agent` inside pi-chat, 6,481 lines across a protocol file, a thread, a chat panel, a sessions panel, pickers and a settings view built from Zed's own widgets, and in `crates/pi_agent` in the app. The `protocol.rs` in the reference is 380 lines, the same length as the core's.

`apps/pifracta` takes a third path. Its `pifracta-rpc` crate has a 630-line client and a 2,257-line `types.rs`, and `pifracta-pi` builds a full application on top: command palette, sessions, a skills page, an MCP page with secret references, diff viewer, a signed updater and a git page.

[Amrit: please say which of the three is the one you want new hosts to start from, and whether pifracta-rpc replaces pi_chat_core or lives beside it. Please also say whether pi (pi.dev) is software you have agreed terms with or use under its public licence, so this guide can state the relationship correctly.]

## What I ran and what I did not

I ran the Rust core's 22 tests, the three extensions' 60 Node tests, a replay of 100,000 deltas through the reducer, an interleaving check, the unknown-record check, the line-splitting comparison in Node and Python, and the guard probes. I did not run an end-to-end chat. The workspace has no pi binary, and the module's mock endpoint (`tools/mock_openai.py`, a scripted OpenAI-compatible server that lets the whole stack run without API keys) needs one. The README's quick start covers that route: a throwaway `PI_CODING_AGENT_DIR`, the mock on port 8765, and `cargo run -p pi_chat_core --example terminal_chat`.

## A starting checklist

Spawn pi with the login-shell environment, because GUI apps on macOS start with a minimal PATH and pi's launcher needs Node on it. Split stdout on LF with a byte reader. Give every command an id and route replies by id. Fold events through a pure reducer and test it with recorded lines. Coalesce notifications on a timer. Keep policy in extensions that re-read their state files on every hook. Make failure a visible state with a restart button. And choose the permission fallback deliberately, since the day the file goes missing is the day you learn which fallback you picked.
