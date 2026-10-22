---
title: "Writing for two readers: designing tools that humans and agents both use"
dek: "The fractaldesign repos treat the agent as a second user of every tool: a generated registry, a linter that explains itself, an MCP server that routes before it serves, a skill made mostly of corrections. Read against the files, the design works where one source feeds both readers and rots where two copies of the same fact are kept by hand."
kind: Essay
projects: root AGENTS.md and README, fractalstyler (agent plugin, MCP server, linter, CLI), mcp/capture-mcp, mcp/gpuiskills-mcp, vsix-and-zed-ext/vsix-template
status: fractalstyler is published (v1.4.0). gpuiskills-mcp is stale in the root AGENTS.md. capture-mcp and vsix-template sit outside the project lists, so their status is uncertain. I read source, READMEs and generated references and counted by script. I did not run the MCP servers, and I did not watch an agent use any of these tools in a session, so every claim about how an agent behaves is reading of the design, not observation of use.
date: 2026-10-21
---

# Writing for two readers: designing tools that humans and agents both use

The root README of the monorepo lists three commands under the heading "Needed". The second is `pnpm scaffold:component <Name> [category]`, and the sentence that justifies it is the best statement of the problem I know in the whole repo: it "stops agents from starting from scratch and slipping into Svelte 4 habits". The README then specifies the output down to the props, a `$props()` destructure with `variant`, `size` and `shape` and a `{@render children?.()}`.

The command does not exist. The root `package.json` has one script, a `test` stub that prints an error, and a search of the tree's package manifests, Markdown, scripts and JSON finds `scaffold:component`, `release:sync` and `gallery:sync` only in that README and in the brief for this series. Measured. The README is honest about this; it opens with "Nothing here is working well, everything is mid-flight. Don't use it." The three items are a wish list, and I treat them as one.

What I find worth an essay is the shape of the wish. The item describes a thing that stops a reader who is not a person from doing what it will otherwise do, and a nicer component generator is a side effect. The repos have treated that reader as a design target since August, and some of what they built for it works. I went through it as one would go through any interface: who reads it, what it tells them, what happens when the reader is wrong.

## The second interface

A tool has a first interface, the one a developer meets: a command, a component, a config file. It acquires a second one the day an agent starts using it, and the second one has different physics. A developer forgives a vague error and reads documentation once. An agent reads nothing it was not handed this turn, believes what it reads, and has no memory of the last failure unless the files hold one.

The registry in fractalstyler is the cleanest case, because one source serves both readers. The `registry` script (`update-registry` followed by `class-vocab`) regenerates `registry.json`, which holds 481 entries, plus `docs/REGISTRY.api.md` and two files inside the skill, `references/fractals.md` (708 lines, every class) and `references/tokens.md` (234 lines, every token). The plugin documentation says the references are "emitted from the stylesheet so they cannot go stale". The claim is checkable and the mechanism is sound: the stylesheet is the source, the registry is a build output, and the prose an agent reads is a second build output. A human reads `REGISTRY.api.md`. An agent greps `fractals.md`. A hand edit to either would be erased by the next `registry` run.

That is the pattern I would keep from the whole repo. Write the fact once, in the place a machine can verify, and generate every copy that a reader sees.

## What an agent needs that a person does not

The skill file, `skills/fractalstyler/SKILL.md`, is 92 lines. Its frame is a closed world: consult the registry first, check `data/recipes.json` for verified compositions, compose only from classes that exist, then run `pnpm lint` and `pnpm check` and expect zero errors. A person would need a paragraph of that. The part a person would never write is the middle, which is a list of things that are absent:

```md
- There is no bare `.xcenter`.
- There is no `.pad-x-*`, `.pad-y-*` or `.w-*`.
- There is no `.border-top`/`.border-bottom`.
- There is no `.icon` class.
```

Those are all four of the "There is no" statements in the file. Beside them sits a warning that a bare `<button data-variant="primary">` "paints nothing", and the prohibition at the head of the plugin documentation, "no new class names, anywhere". Read as a document, this is odd, a style guide made largely of denials. Read as errata it is exact. Each line names a class a language model would produce with confidence, because `pad-x` and `w-` and `icon` are what the average of all stylesheets would call such things, and a closed-world system has no reason to match the average. The lines are negative knowledge, and I judge them the most valuable text in the skill, because a registry tells an agent what exists, and only the errata tell it what its prior will invent. [Amrit: say which of these four lines came from an agent session you watched fail, and which you wrote from anticipation. The file does not record it.]

The linter makes the same move at runtime. Every violation is a `Diagnostic` with a `rule`, a `severity`, a location, and three fields of prose: `found`, `rationale` and `suggestion`. The reporter's header says the box-drawing output "is deliberate: it survives terminal piping and gives coding agents an unambiguous, self-describing block per violation, with a prescriptive fix", and the printed block is labelled `[SYSTEM RATIONALE]` and `[PRESCRIPTIVE AGENT FIX]`. A human linter reports the line and trusts the reader to know why. This one reports the line, the reason and the replacement, because the agent holds no context that would let it infer the second and third.

The MCP server extends that into a conversation. It exposes eight tools I could count in the source: `guide_styling`, `search_classes`, `get_tokens`, `snap_to_tokens`, `get_recipes`, `css_to_classes`, `lint_markup` and `get_system_rules`, plus four resources (the class registry, the token dictionary, the canonical recipes, the design rules) and two prompts, `design_component` and `audit_markup`. The tool that interests me is `lint_markup`, which "detects unregistered classes with fuzzy suggestions". An agent that invents `.pad-x-md` gets back the nearest real names. The error and the repair arrive in one reply, in the vocabulary the agent was already working in.

## The door you hand an agent

The plugin documentation, in a paragraph that sits between its description of the skill and its install instructions, contains the sentence that connects this essay to the previous one:

```md
If you tell an agent they can use `_08_own` to add their own classes, they WILL do it, even for all that existing classes already achieve.
```

The author knew. The document, `reserve/docs/12-agent-plugin.md` in the package, then states its rules for agents: compose in markup, do not create classes. The remedy that follows by implication is to leave the escape hatch out of what an agent is told. Set beside `fracta-era1`, whose own layer stands at 1,375 lines, the sentence is consistent with what happened, though I cannot show that any one agent's session caused any one of those lines. In that app the rule file says what form authored styles take, which already assumes that authored styles will exist.

The design lesson is narrow and I think general. For a human, an extension point is a courtesy. For an agent it is a path of least resistance, and every document that mentions the path advertises it. A tool written for two readers has to decide what the second reader is allowed to know exists.

## Disclosure as a design problem

`gpuiskills-mcp` is the repo's most considered answer to that question, and I read its README with more interest than its code. The server serves guidance for GPUI and Rust in 14 skills, and its first design decision is that the agent should never load them all. The entry point is a tool, `route_task`, that takes a sentence and returns "playbook + skills to load, rule files to open first, pre-finish checks". The README gives an example:

```
route_task("debounce a search box and update the list")
  → playbook + skills to load, rule files to open first, pre-finish checks
```

The server's `instructions` string, sent when the client connects, tells every client this workflow, so the routing does not depend on the user having written it into a prompt. The curated metadata, "use when / skip when / triggers / start with / pairs with", lives in `routing.json`, which the server validates against the library on startup and warns about on stderr. The package has six tools, a skill catalogue split into three layers (orient, build, verify), and about 1,180 lines of TypeScript across four source files.

The detail I find most useful is a directory decision. The served corpus sits in `library/`, and the README states the reason: "plugin hosts auto-load everything under `skills/` as native skills, which would put all 14 descriptions in context and defeat progressive disclosure." One native skill, `skills/gpui-skills/SKILL.md`, exists to tell the agent to call `route_task`. The shape of the folders is the interface. Where a file lives decides whether an agent sees it at the start of the session or after it asks.

The status is a caveat. The root `AGENTS.md` lists `gpuiskills-mcp` as stale, and the README marks its OpenCode entry point "unverified". I would not adopt it as it stands. I would read its routing file before building anything similar, because it gets the order right: discover, then load one thing, then load one rule.

## The agent as the writer

Every example so far has an agent reading. `capture-mcp` runs the other way. It is an MCP server whose tools let an agent write a structured Markdown note into a folder, with five tools (`write_capture`, `create_capture` as an alias, `list_captures`, `read_capture` and `search_captures`) and a frontmatter schema of title, description, source and a `type` drawn from five values: generic, project-specific, memory, snippet and doc. The destination is a folder under the author's own documents, set in the README and overridable through the `CAPTURE_DESTINATION_FOLDER` environment variable.

The notable thing is what the format is for. The agent writes in a form that a person, or another agent, will later search, so the capture is a handover between two readers who are never in the room together, one in this session and one in a later session. The `source` field records the agent's reference to the context, and `type: memory` names the purpose outright. It exists in two implementations, `index.js` at 414 lines and `server.py` at 359. I cannot tell why; my guess is that the clients it was configured for preferred different runtimes. The README's sample config points at a scratch path and not at the repository, so the copy that runs may sit outside it. Whatever the origin, a shared capture folder is a modest and workable answer to the loss of context between sessions.

## Where the second interface rots

The registry works because one source feeds every copy. The places where the design fails are the places where two readers each got their own hand-written copy.

The project lists are the clearest. The root `AGENTS.md` gives every project a status from a fixed vocabulary, `current`, `published`, `stale` or `uncertain`, which is exactly the kind of closed set an agent can use. `packages/index-packages.json` carries the same statuses for the packages. They disagree about negentropy, which `AGENTS.md` lists as stale and the index lists as current, and I could only find that by reading both. Two lists, one fact. An agent asked "is negentropy maintained?" gets a different answer depending on which file it opened first.

The rule files tell agents what to do and then fail to do it. `vsix-template/AGENTS.md` requires every project README to contain commands for dev, desktop and build. The template's own README has three lines under Commands, `Dev: TODO`, `Desktop: TODO` and `Build: TODO`, and `grokbotmade` has the same three. Across the packages, apps, modules and MCP directories I counted 44 READMEs, and 17 of them carry `Dev: TODO`. A rule an agent reads and a file the same agent opens, in conflict, teach the agent which of the two to ignore.

The layer numbering has drifted as well. The plugin documentation names `_08_own.sass` as the place a human authors project styles, and the `fractalstyler` scaffold seeds `_09_own.sass` as "the sanctioned extension point", with a comment that tells the author to put a trailing `// …` on a selector line so the registry builder can lift it into a description. That comment is a good piece of design, since it makes documentation a by-product of writing the rule. The file name it seeds disagrees with the document that describes the extension point. The two may belong to different versions, since the plugin manifest beside that document is fractalstyler2 0.8.0 and the package is 1.4.0, but a reader holding both has no way to tell which is current.

Lastly, both `AGENTS.md` files carry absolute paths under `/Users/amrit/`. Those are correct on one machine and dead links anywhere else, and nothing in the file says so.

## What I could not see

Everything above is read from files. I did not run any of the servers, install the plugin into a host, or watch an agent call `lint_markup` and take its suggestion, so the central question of the whole design is untested here: does the agent that receives a fuzzy suggestion apply it, or write the class anyway? The diagnostics are shaped to be followed, and the skill is shaped to be believed. Whether they are, in a session, is a measurement the repository does not hold. [Amrit: if you kept any session where an agent was corrected by the linter or by the MCP server, the transcript would settle this section better than my reading can.]

## What the design target needs

Taken together, the working parts suggest a short specification for "tell your agent to use this", and the repo has most of it.

The vocabulary has to be closed, generated and searchable, so that the agent's search has an answer and the answer cannot be stale. The errors have to carry a reason and a replacement in the same vocabulary. The skill has to record what the model's prior will invent, because the registry cannot. The corpus has to be disclosed in steps, with the routing decided by the server and the folder structure that enforces it. A rule file has to be true of the repository it sits in. And every convenience that is offered to the human, the extension point most of all, has to be considered as an offer made to the agent too.

The wish list in the README is where I would start. A `scaffold:component` that writes a Svelte 5 file with `$props()` and no `<style>` block would remove the blank page that an agent otherwise fills from habit. It would also be a second interface in the sense this essay means, a command that is also a rule. It would work for the same reason the registry does: it would keep one copy of the fact, and the files would be generated from it.
