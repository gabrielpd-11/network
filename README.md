# Network Studies

My study notes on networking, security and open-source tools, built with [Astro](https://astro.build).

**Live:** https://gabrielpd-11.github.io/network/

## Run it locally

```powershell
npm install
npm run dev
```

Then open http://localhost:4321/network/

## Add a note

Create a Markdown file in `src/content/notes/`, for example `ospf-basics.md`:

```md
---
title: OSPF basics
description: Areas, LSAs and neighbour states in one page.
topic: networking        # networking | security | opensource
date: 2026-12-01
tags: [OSPF, ENARSI]
pdf: /files/ospf.pdf     # optional, put the file in public/files/
draft: false             # optional, true hides it
---

Write your note here in Markdown.
```

That's it: it shows up on the home page, on its topic page and at its own URL.

## Where things live

| What | Where |
| --- | --- |
| Name, nav, topics, tools, socials | `src/site.ts` |
| Notes | `src/content/notes/*.md` |
| Images and PDFs | `public/imgs/`, `public/files/` |
| Blocks (Hero, Section, CardGrid, LogoGrid, Figure) | `src/components/` |
| Pages | `src/pages/` |
| Colours, fonts, spacing | `src/styles/global.css` (the `:root` tokens) |

## Deploy

Pushing to `main` builds and deploys through `.github/workflows/deploy.yml`.
One-time setup: in the repo's **Settings → Pages**, set **Source** to **GitHub Actions**.
