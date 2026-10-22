---
title: "Benchmarking LLMs as UI designers"
dek: "A SvelteKit studio streams three design variations at a time from six provider gateways, with every prompt template editable at runtime. It has one saved run on disk. That run fails the harness's own first test in three of three artifacts, and it shows what a fair benchmark of design output would have to control, capture and judge."
kind: Assessment
projects: sveltekit (design benchmark studio), negentropy-ui, grokbotmade (Rta UI)
status: sveltekit current; negentropy-ui current; grokbotmade stale in packages/index-packages.json and current in the root AGENTS.md, so uncertain. The studio's source was read in full for the generation path; its one saved creation was parsed and rendered in headless Chromium with webfonts blocked. One model, one prompt, one run. No provider other than the one in that run was exercised, and the studio's README says two of its provider paths are unverified end to end.
date: 2026-10-21
---

# Benchmarking LLMs as UI designers

The only run the studio has saved asked for "1 beautiful button for devanagari font" and went to `deepseek/deepseek-v4.1-flash-fast` through the Command Code gateway. The model returned three documents of 11,663 to 14,525 characters, and the app put each into an iframe. Every one of them opened with a sentence of English: "Here is a raw HTML document that turns a Devanagari font sample into a chiseled basalt plinth button". The instruction the model had been given ended with "Return ONLY RAW HTML. No markdown fences."

That is the finding the studio has produced so far, and it arrives before any judgement of design. The harness cannot yet tell the difference between a model that designs badly and a model that talks first. A design benchmark that cannot make that distinction is measuring its own plumbing, and this essay assesses how much more than plumbing the studio is, what it would take to make it a benchmark, and where the repository's other two ideas, closed contracts and the Rta UI component library, change the question.

## The studio and my stake in it

The package is `ai-design-bench-sveltekit`, kept in `packages/sveltekit`. Its README describes it as a standalone SvelteKit 2 and Svelte 5 rebuild of an original Vite and React app, reusing the original stylesheet, and the server and store files carry Apache-2.0 licence headers (the route files and some components carry none). I did not write the original and the repository does not name it. [Amrit: which app is the original, and is the licence header inherited from it? I have left the credit line out instead of guessing at it, and it needs your answer before this ships.]

What I did build is the rebuild: server-side routes so that provider keys never reach the browser, six built-in providers (Google Gemini, OpenRouter, OpenCode Zen, OpenCode Go, Command Code and Anthropic, with seeded lists of 5, 5, 9, 16, 10 and 7 models, 52 in all), a settings modal that edits providers, pinned models and prompt templates at runtime, and a gallery that stores finished runs. I have an interest in thinking it works. The assessment below is written against that interest. [Amrit: say here which parts you specified and which an agent generated and how you checked them. The style note asks for that accounting and the repository does not hold it.]

## Four axes

A benchmark of generated design has to answer four questions, and I will put every part of the studio through the same four. **Control** asks what the experimenter holds fixed. **Parity** asks whether each model receives the same conditions. **Capture** asks what survives a run. **Judgement** asks how an output becomes a score.

| Axis | What the studio does | Kind of claim | Verdict |
| --- | --- | --- | --- |
| Control | Five editable templates, a temperature per template, three parallel generations per prompt | Read from `prompt-defaults.ts` and `studio.svelte.ts` | Strong on prompts, weak on the directions, which the model under test writes for itself |
| Parity | One chat-completions wire format, a protocol switch for OpenCode Go, a token ceiling set on one branch only | Read from `providers.server.ts` | Partial; conditions differ by provider in two documented places |
| Capture | Saves provider, model, prompt and the HTML of artifacts marked complete | Read, and checked against the one saved run | Thin; no timing, no tokens, no raw response, no failures |
| Judgement | The person looking at three iframes | Observed | Absent as a mechanism |

## Control: what the experimenter can hold fixed

The five operations are `styles`, `artifact`, `variations`, `homepage` and `placeholders`, and each is a template with its own temperature. Tokens such as `{{prompt}}`, `{{styleName}}` and `{{referenceHtml}}` are substituted on the server in `renderTemplate`, so the browser sends an operation name and parameters and never the instruction. That is the right shape for an experiment. The prompt is a configuration value, versioned by whoever edits it, and the same value reaches every model.

The generation path has two steps. The `styles` operation, at temperature 0.9, asks the model for a raw JSON array of three design directions. Then three `artifact` requests, one per direction, stream in parallel through `Promise.all`, each also at 0.9, each writing into its own card as chunks arrive. `variations` runs a different way: one request at temperature 1.2 asks for three radical alternatives and returns one JSON object per line.

The control problem sits in the first step. The directions that shape the three artifacts are written by the model being tested. Run the same prompt on two models and each arrives at the artifact step with a different brief: one is asked for "Chiseled Basalt Shirorekha Plinth", the other for something else. The spread between their outputs then mixes the model's design ability with the model's ability to name directions, and the two cannot be separated afterwards. The studio already contains the control. When style generation fails or returns fewer than three names, `sendMessage` falls back to a fixed array: `FALLBACK_STYLES`, three names. A benchmark mode would use that array for every model by choice instead of by accident.

Sampling is the second gap. Each cell of a comparison, one model on one prompt, holds one sample per direction, at a temperature the experimenter cannot pin because no seed field exists in `GenerateRequest`. One sample at 0.9 says what the model did once. Whether it does that again is the first question a reader of any leaderboard will ask.

## Parity: the same conditions for every model

Every provider is reached through `POST {baseUrl}/chat/completions` with the prompt as a single user message, which keeps the comparison honest. OpenCode Go is the exception. It serves each model on exactly one of three wire protocols (documented at [opencode.ai/docs/go](https://opencode.ai/docs/go/#endpoints)), so the stored model entry carries a `protocol` of `chat`, `responses` or `messages`, `resolveProvider` refuses a Go model that lacks one, and `buildChatRequest` branches on it. Sixteen models are seeded there, with three on `responses` and four on `messages`.

Two asymmetries survive that work, and both are visible in the request builder. The `messages` branch sets `max_tokens: 16384`; the `chat` and `responses` branches send no ceiling, so the provider's default decides where a long document is cut. And the OpenRouter provider ships `extraBody: { reasoning: { enabled: true } }`, so a model reached there may spend tokens thinking before it writes while the same model reached elsewhere may not. The README flags the second as OpenRouter-specific and editable under Advanced. A comparison between gateways inherits the difference unless the experimenter sets both fields on every provider.

Temperature has its own rule. Anthropic caps it at 1, so the `messages` branch clamps with `Math.min(1, Math.max(0, temperature))`, and the 1.2 of the `variations` template becomes 1.0 for Claude models and stays 1.2 for the others. The README states this. It also means the `variations` operation compares two sampling regimes and calls them one.

Finally, the README says the Anthropic and Command Code paths were unverified end to end when the studio was built, because no key was available. Their base URLs and error shapes were confirmed against the live services, and the Command Code and OpenCode Go model lists were fetched live. The one saved run went through Command Code, so that path has now worked once.

## Capture: what survives a run

`persistSession` runs when all three artifacts have finished. It keeps those with `status === 'complete'` and non-empty HTML, and writes the prompt, provider, model, timestamp and for each artifact its id, direction and HTML to `.data/creations/{id}.json`. The saved run weighs 43,671 bytes.

Four things never reach that file. There is no timing: neither time to first token nor total duration is recorded, though both are visible to the code that reads the stream. There is no token count and no sign of whether a response ended on its own or was cut. The raw response is gone, because the text written is the output of `stripFences`, so the preamble and trailing prose that I measure below are present only because the stripper failed to remove them. And failed or empty generations are dropped before saving. A benchmark in which a model's worst runs leave no trace reports survivors.

The word "complete" also hides a weakness. `generateArtifact` sets the status to `complete` when the stripped text is non-empty. A response that is entirely an apology is complete. A document cut off at the token ceiling is complete. The gallery's definition of success is the arrival of characters.

## Judgement: the three iframes

The studio's judge is a person looking at three cards and clicking one. That is a legitimate design tool and a poor measuring instrument. A search of the source for rating, score, vote, rank, rubric and blind returns nothing, and `Creation` has no field for an opinion. The gallery stores what was made. It stores no opinion of it.

What the saved run offers in place of a score is a set of measurements I took by hand. I parsed the three artifacts, rendered them in headless Chromium at 900 by 600 pixels, and ran each twice: as the app strips them (`stripFences`, then `srcdoc`), and sliced from the first `<!doctype` to the last `</html>`.

| Artifact | Characters | Characters before the doctype | Prose after `</html>` | Mode as the app strips it | Mode after slicing | Monospace font loaded | Button radius |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chiseled Basalt Shirorekha Plinth | 13,577 | 191 | yes | quirks | standards | IBM Plex Mono | 0 px |
| Molten Brass Bindu Seal | 11,663 | 332 | no | quirks | standards | JetBrains Mono | 28 px |
| Woven Palm-Leaf Matra Loom | 14,525 | 182 | yes | quirks | standards | IBM Plex Mono | 4 px |

Measured: all three artifacts open with an English sentence and a markdown fence, and the app's `stripFences` removes a fence only at the very start of the text, so it removes none of them. The preamble prints into the card. The first and third artifacts also carry a markdown explanation after the closing tag, which the HTML parser places in the body after the button, so the body text of the basalt card, preamble and trailing prose included, runs to 1,392 characters where the document proper holds 60. The brass response opens a fence and never closes it. Because a document preceded by prose lacks a leading doctype, the browser renders all three in quirks mode.

The repair is twenty lines and it fits the signature the app already has:

```ts
export function extractDocument(text: string): { html: string; complete: boolean } {
  const lower = text.toLowerCase();
  const start = lower.indexOf('<!doctype');
  if (start === -1) return { html: stripFences(text), complete: false };
  const end = lower.lastIndexOf('</html>');
  return end === -1
    ? { html: text.slice(start), complete: false }
    : { html: text.slice(start, end + 7), complete: true };
}
```

This proves one thing. A document that ends in `</html>` is a definition of complete that a machine can check, and the `complete` flag it returns is the first useful column the saved file lacks. After slicing, all three render in standards mode and show their button.

## What the three buttons show

Observation and judgement now, and they carry less weight than the measurements.

The prompt's visual rules were followed unevenly. Rule 1, materiality, lists "marble, dark sheet, metal, clay", and the directions returned are stone, metal and a woven leaf: the model read the list and answered from it. Rule 2 says "reserve monospace for code". The artifacts hold no code, and every one of them loads a monospace face for its small captions, in all three cases. Rule 6 asks for radius to depend on material, and 0 px on basalt and 28 px on brass is a defensible reading of "coal sheets not, clay can be round", with 4 px on woven leaf in between. The motion rule was met everywhere: the three documents define 5, 4 and 6 `@keyframes` blocks and each carries a `prefers-reduced-motion` query.

The convergence is stronger than the compliance. All three sit on a near-black stage with one centred button, and two of them add a spaced-capital caption above it and a hint line below. Three directions produced one composition in three finishes. The artifact template names "dark sheet" among its materials, and the model may have read that as a stage colour. I did not test that reading.

Webfonts were blocked in my sandbox, so the next point is unconfirmed with the real fonts. With fallback faces, the Devanagari label is clipped in the basalt and palm-leaf buttons, reading "देवनाग" and "देवन" where the text is longer. The brass button shows its full word, but its small sub-label, "SEAL 001 · BRASS", is low in contrast against the metal. Whether the real webfonts fix the clipping needs a run with the network open. All three documents also depend on Google Fonts, so a judge that renders offline sees something other than the design the model intended.

## What a fair benchmark would add

Every addition below sits on something the repository already has, and the order is the order I would build them in.

1. **Extract before storing.** Replace `stripFences` with the extractor above, save the raw response beside the extracted document, and store the `complete` flag, the character count, the first-token and total times, and the error text of failures as rows.
2. **Freeze the directions.** A benchmark mode takes the three names from `FALLBACK_STYLES` or from a stored list, so models receive the same brief.
3. **Sample.** Five generations per cell as a floor, with temperature, `max_tokens` and reasoning settings pinned and written into the saved record. The README's notes on each provider say which fields it accepts, so the pinning rules can be written from them.
4. **Check mechanically first.** Standards mode, closed document, no network request except fonts, computed contrast ratios on text, presence of a reduced-motion query, and the prompt's own rules as assertions: monospace only inside code elements, border radius from a per-material table. Each is a function from HTML to a boolean or a number, and none needs a person.
5. **Then ask people, blind.** Hide the model name, show pairs, and record the choice and the reason in a field on the saved creation.

The mechanical layer already has a cousin in this repository. `negentropy-ui` compiles components from roles and tokens and verifies the result with 11 gates, and its agent linter returns three-part diagnostics that include a nearest valid replacement. The `design-system` folder in the studio goes further than the prompt templates do: `resolveComponentPrompt` turns "create a primary button" into the exact definition plus literal token values and a hash of the source spec, with a suggested temperature of 0.2. Its comment states the design goal: "the model receives values, never names it must guess". That gives the benchmark two arms. The open arm uses the five templates and the human judge, and measures taste under freedom. The closed arm uses resolved prompts and the contract's checks, and measures whether a model can follow a specification it can see. A model could place first on one and last on the other, and a designer choosing a model for the closed work needs the second ranking more than the first.

The playbook documentation claims that structured linter diagnostics let coding agents resolve "100% of design system violations in a single correction round". I did not reproduce that and the benchmark behind it is not in the repository, so I treat it as a claim awaiting its own run. The closing-the-world essay in this series gives the full accounting of those pipelines.

The Rta UI library is the third piece, and the least settled. The artifact template opens with "You are Rta UI". The studio's save path converts a chosen artifact into a `.svelte` file in its own store under `.data/components`, with provenance (prompt, provider, model, direction), and the code I read connects that store to the `grokbotmade` package by name only. In Sanskrit usage rta is the ordering principle, the pattern that things follow, and a persona carrying that name received a prompt with no ordering principle in it beyond adjectives. The package is listed stale in `index-packages.json` and current in the root `AGENTS.md`, and its README still shows TODO for dev, desktop and build commands. I treat its status as uncertain. If the best outputs are meant to graduate into that library, the benchmark's closed arm is the gate they should pass first.

## A line on safety

A benchmark runs the output of many models, and the studio renders each in an iframe with `allow-scripts` and `allow-same-origin` together. Its README says that combination can escape the sandbox and asks the reader to treat generated HTML as untrusted if the studio is hosted for others. The settings API is unauthenticated, and keys sit in plaintext in `.data/config.json`. A local tool for one person tolerates that. A shared leaderboard that executes strangers' prompts through it would not.

## What to take from it

The studio is a capable parallel generator with a good server boundary and editable prompts, and it has the parts of a benchmark in the wrong places. The control it lacks, frozen directions, is already in the file as a fallback. The capture it lacks is a handful of fields. The judge it lacks is the largest piece of work, and the mechanical half of that judge can be built from checks the repository already runs elsewhere.

The one saved run is useful as it stands. A model told to return only HTML returned a paragraph, a fence, a document and in two cases an essay, and the harness took it for a finished design. Fix the extractor first, because every later number passes through it. Then run the same three frozen directions through the six providers five times each and publish the pass rates before anyone publishes a ranking. A table of how often each model obeys the format line is a more reliable first leaderboard than any table of taste.

[Amrit: if you want the extractor, the `complete` flag and the new fields on `Creation` written into `packages/sveltekit`, say so and I will make the change, with a benchmark mode that reads the frozen directions from a stored list.]

## References

- `packages/sveltekit`: `README.md`, `src/lib/prompt-defaults.ts`, `src/lib/stores/studio.svelte.ts`, `src/lib/server/providers.server.ts`, `src/lib/server/config.server.ts`, `src/lib/design-system/resolve.ts`, `src/lib/utils.ts`, and the saved creation in `.data/creations`.
- `packages/negentropy-ui` README and `packages/ui-automation-playbook/affedo/docs/agent-linter.md`.
- OpenCode Go endpoints: [opencode.ai/docs/go](https://opencode.ai/docs/go/#endpoints); Gemini's OpenAI-compatible endpoint: [ai.google.dev](https://ai.google.dev/gemini-api/docs/openai); OpenRouter models: [openrouter.ai/models](https://openrouter.ai/models); Command Code provider docs: [commandcode.ai](https://commandcode.ai/docs/provider).
