---
title: "Hello, World: Building a Minimal JS Blog in Astro"
summary: "A quick test post verifying Markdown typography, syntax highlighting, and content collection routing before publishing real articles."
pubDate: 2026-12-26
tags: ["astro", "css", "web-dev"]
draft: false
---

Welcome to the blog. This placeholder post exists to test how headings, lists, blockquotes, and code blocks render across `/blog` and `/blog/helloworld`.

## Why Markdown and Minimal JS

Keeping posts as plain `.md` files inside `src/blog/` means zero runtime overhead, full type safety through `astro:content`, and clean styling driven directly by `global.css` tokens.

### What Gets Tested Here

- Fluid typography and vertical rhythm on long-form paragraphs
- Scoped heading rules and accent list markers
- Blockquotes and inline `code` formatting
- Shiki syntax highlighting in light and dark modes

> Good architecture stays out of the way—both for the reader and for the person maintaining the codebase.

## Code Block Sample

```ts
import { getCollection } from "astro:content";

const posts = await getCollection("blog", ({ data }) => !data.draft);
console.log(`Loaded ${posts.length} published post(s).`);
```
