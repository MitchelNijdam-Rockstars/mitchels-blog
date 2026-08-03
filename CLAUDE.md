# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal blog of Mitchel Nijdam, built on Astro 5 (static output) with a Svelte integration for the
two interactive islands. Started from the [Charca/astro-blog-template](https://github.com/Charca/astro-blog-template)
(see `ORIGINAL_README.md` — it is the upstream template readme, not a description of this site).

## Commands

```bash
npm run dev
```

```bash
npm run build
```

```bash
npm run preview
```

There is no test suite, linter, or formatter configured. `npm run build` is the only verification step —
it type-checks the content collection schema and fails on broken `getStaticPaths` / frontmatter.

## Deployment

Push to `main` → `.github/workflows/deploy.yml` builds and publishes `./dist` to GitHub Pages.
The live site is `https://blog.mitchelnijdam.com`, configured as `site` in `astro.config.mjs`; that value
feeds every canonical/OG/permalink URL via `Astro.site`.

## Content architecture

Posts are a single content collection defined in `src/content.config.js`, loaded with a glob from
`src/data/blog-posts/`. Two things about it are easy to get wrong:

- **The URL comes from the `slug` frontmatter field, not the filename.** `src/pages/blog/[slug].astro`
  builds paths from `post.data.slug`. The `N-` filename prefix (`6-my-ideal-stack-in-2026.md`) is only an
  authoring/ordering convention and never appears in a URL.
- **The loader pattern is `*.md` only.** `@astrojs/mdx` is installed and registered, but an `.mdx` post
  will be silently ignored until the glob pattern in `src/content.config.js` is widened.

Required frontmatter (enforced by the Zod schema): `title`, `slug`, `publishDate`, `description`, `tags`.
`publishDate` is a free-form string (`24 January 2026`) that gets sorted with `new Date(...)` in
`src/pages/blog/index.astro` — keep it in a format `Date` can parse.

### Adding a post

1. Create `src/data/blog-posts/<N>-<name>.md` with the frontmatter above.
2. Put images in `public/assets/blog/<N>-<name>/` (matching the markdown filename, without extension) and
   reference them with absolute paths: `![alt](/assets/blog/<N>-<name>/image.webp)`.
3. Images are compressed to `.webp` via [Squoosh](https://squoosh.app/editor) before committing.
4. Commit message convention for posts: `Blog <N>: <topic>`.

`REVIEW_PROMPT.md` is the prompt Mitchel uses to get editorial feedback on a draft post — use it when
asked to review a post's writing.

### Markdown pipeline

Configured in `astro.config.mjs`: Shiki with the `nord` theme, `remark-gfm`, `remark-smartypants`, and
`rehype-external-links` forcing `target="_blank"` on outbound links.

## Styling and theming

- `src/styles/global.css` holds the CSS custom properties and all styling for rendered markdown bodies.
  **Post-content styling belongs there** (`.container`, `.content`, element selectors) — Astro `<style>`
  blocks in components are scoped and cannot reach markdown output.
- Dark mode is the `theme-dark` class on `<html>`. It is set in **two** places that must stay consistent:
  the inline anti-FOUC script in `src/components/BaseHead.astro` and `ThemeToggleButton.svelte`, both
  reading/writing `localStorage.theme`.
- Fonts are self-hosted in `public/assets/fonts/` and declared in `src/styles/fonts.css`.

## Client-side behaviour

Almost everything is static HTML. The exceptions:

- `ImageLightbox.svelte` — mounted once in `BaseLayout.astro` with `client:load`; on mount it queries
  `.content img` and wires click handlers. Anything that should be zoomable must render inside `.content`.
- `ThemeToggleButton.svelte` — `client:load` in `Nav.astro`.
- Tag filtering on `/blog` is plain vanilla JS in the page's `<script>` block, driven by `data-tags`
  attributes on `.post-item`. The five most-used tags show by default; the rest hide behind the `...` button.
- `ClientRouter` (view transitions) is enabled in `BaseHead.astro`, so islands re-initialise on navigation.
- Google Analytics `gtag` is inlined in `BaseHead.astro`.

## Known quirks

Permalink construction is inconsistent across pages: `index.astro`, `about.astro` and `blog/index.astro`
build `${Astro.site.href}mitchels-blog/...` (a leftover from a GitHub Pages subpath that no longer applies),
while `blog/[slug].astro` produces a double slash via `${Astro.site.href}/blog/...`. These only affect
canonical/OG metadata, not routing. Don't "fix" one in isolation — they should be normalised together.
