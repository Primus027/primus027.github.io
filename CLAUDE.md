# Farhan's Blog (primus027.github.io)

Personal portfolio + blog. Built on the AstroPaper v6 theme (Astro 6, Tailwind 4).
Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.
The audience is professors (funded MS admissions) and ML engineers. Keep it minimal, fast and easy to maintain.

## Rules

- **Keep the current design.** Don't change the colours (`src/styles/theme.css`), the font (Lora),
  light/dark mode, or the overall look unless asked. Restructure content, not style.
- **Don't invent content.** No made-up projects, papers, awards or bio facts. Use `[TODO: …]` placeholders.
- **No heavy dependencies.** The tab switching is a small inline script in `src/pages/index.astro`. Keep it that way.
- Images go in `src/assets/` (optimized at build time), not `public/`.
- Don't commit or push unless the owner asks.

## Layout of the site

The homepage `src/pages/index.astro` is one page with tabs: **Home · Research · Projects · Blog**, plus a **CV** nav link.

- Tabs set the URL hash (`/#research`), so you can link to a tab and the back button works.
- All tab content is in the HTML. With JS off the sections are shown stacked.
- A tab with no entries is hidden automatically (`src/utils/getHomeSections.ts`).
- The nav lives in `src/components/Header.astro`: the site title (normal weight) on the left and the tabs on the right, on every page.
  On the homepage the title is the page's `<h1>`. Clicking the title opens the Home tab (`/#home`).

## Common tasks

### Add a research item or a project

Create one Markdown file (frontmatter only) in:

- `src/content/research/` → Research tab (thesis, papers, preprints, research projects)
- `src/content/projects/` → Projects tab (hackathons, competitions, open source, passion projects)

```yaml
---
title: "Project title"
date: 2026-03-15            # newest first
summary: "One line: what it is and why it matters."
tags: ["Hackathon", "Award"] # free-form, e.g. Thesis, Preprint, Open Source
links:                       # all optional
  paper: "https://..."
  code: "https://github.com/Primus027/..."
  demo: "https://..."
thumbnail: ./images/my-project.png  # optional, path relative to this file
draft: true                  # optional, hides it
---
```

Copy `example-research.md` / `example-project.md` as a starting point, then delete the examples.
The fields are defined in `src/content.config.ts`, and cards are drawn by `src/components/EntryCard.astro`.

### Add a blog post

Add `src/content/posts/my-post.md` (or `.mdx`). It gets its own page at `/posts/my-post/` and shows up in the Blog tab.
Required frontmatter: `title`, `description` (the one-line summary in the list), `pubDatetime`.
Optional: `tags`, `draft: true`, `modDatetime`, `ogImage`. See `src/content/posts/example-draft-post.md`.
A share image is generated automatically for each post.

### Update the CV

Replace `public/cv.pdf` (keep that exact filename). The CV nav link opens it in a new tab.

### Change the profile photo, intro or links

- Photo: replace `src/assets/images/profile.jpg` (square, about 720×720).
- Intro text: the Home section in `src/pages/index.astro`.
- Links (GitHub, LinkedIn, email, Google Scholar): `socials` in `astro-paper.config.ts`. `name` must match an
  SVG in `src/assets/icons/socials/`. Add a `scholar.svg` there before enabling Scholar.

### Site title, tagline, URL, metadata

All in `astro-paper.config.ts` (the only config file you edit). `src/config.ts` just fills in defaults.
`site.url` drives the canonical URL, Open Graph, sitemap, RSS and robots.txt.
`site.description` is the meta / Open Graph description (it isn't shown on the page).

### Favicon

`public/favicon.svg`. Replace it with your own SVG.

## Fonts

- Site font: **Lora** (the same font huyenchip.com uses), set in `astro.config.ts` (`fonts`). It's downloaded from
  Google at build time and self-hosted. The CSS variable is `--font-lora`, mapped to `font-app` in `theme.css`.
- Code blocks use the system monospace font (`src/styles/global.css`).
- Share images (`src/pages/og.png.ts`, `src/pages/posts/[...slug]/index.png.ts`) load Lora's `woff` files through
  `src/utils/loadOgFonts.ts`, because satori can't read woff2. They come from the separate `--font-lora-og` entry in `astro.config.ts`, which no page loads.
- Page width: `max-w-app` in `src/styles/global.css` (currently `max-w-4xl`).

## No scrolling on PC

The Home tab must fit on a PC screen without scrolling (checked at 1280×593 up to 1920×969 viewports).
Phones may scroll. For short PC screens there's a `short:` Tailwind variant (`src/styles/global.css`:
width ≥ 640px and height ≤ 720px) that tightens the header, footer, photo and intro spacing.
If you lengthen the Home text, re-check at a 1280×593 viewport. Long Research/Projects lists and blog posts will scroll.

## Commands

```sh
npm run dev      # dev server at http://localhost:4321
npm run build    # production build into dist/
npx astro check  # type check
```
