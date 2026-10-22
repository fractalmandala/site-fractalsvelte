---
title: This eager glob fucks up the page loads
tags:
 - software-craft
 - debugging
category: frustrations
---

I am not using it. I don't want it. `import.meta.glob` over `/src/routes/docs/*.md` with `{ eager: true }` is a clever default that makes my docs site heavy.

Do not "help" the docs into a barrel import.
