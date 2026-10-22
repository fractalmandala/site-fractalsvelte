---
title: Agent docs and human docs are different rooms
tags:
 - ai-agents
category: ai
---

All agent docs - AGENTS.md, GEMINI.md, soul.md - sit inside the plugin. Nothing the agents need should live outside the plugin folder.

Some docs can live in the plugin to support humans too (armory). Agents may read those and benefit. That is allowed.

What I do not like: the agent immediately stuffing user-facing writing into the agent closet, or scattering agent instructions across the repo where a later session will not find them.

Two audiences. Two places. Do not collapse them because markdown is markdown.
