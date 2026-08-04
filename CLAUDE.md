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
`src/data/blog-posts/<lang>/`. Three things about it are easy to get wrong:

- **The URL comes from the `slug` frontmatter field, not the filename.** `src/pages/blog/[slug].astro`
  builds paths from `post.data.slug`. The `N-` filename prefix (`6-my-ideal-stack-in-2026.md`) is only an
  authoring/ordering convention and never appears in a URL.
- **`slug` is also the collection entry id**, which is why `src/i18n/posts.js` derives the language from
  `post.filePath` and not from `post.id`. It also means the two language versions of a post **must not
  share a slug** — give the Dutch version a Dutch slug.
- **The loader pattern is `**/*.md` only.** `@astrojs/mdx` is installed and registered, but an `.mdx` post
  will be silently ignored until the glob pattern in `src/content.config.js` is widened.

Required frontmatter (enforced by the Zod schema): `title`, `slug`, `publishDate`, `description`, `tags`.
`publishDate` is an ISO date (`2026-01-24`) parsed with `z.coerce.date()` and formatted per language at
render time — never write a human-readable date into the frontmatter.

### Adding a post

1. Create `src/data/blog-posts/<lang>/<N>-<name>.md` with the frontmatter above (`<lang>` is `en` or `nl`).
2. Put images in `public/assets/blog/<N>-<name>/` (matching the markdown filename, without extension) and
   reference them with absolute paths: `![alt](/assets/blog/<N>-<name>/image.webp)`. Both language versions
   share one image folder.
3. Images are compressed to `.webp` via [Squoosh](https://squoosh.app/editor) before committing.
4. Commit message convention for posts: `Blog <N>: <topic>`.

## Internationalisation

The site is bilingual (English + Dutch). English keeps the original unprefixed URLs; Dutch lives under
`/nl/`. This is `prefixDefaultLocale: false` in the `i18n` block of `astro.config.mjs`.

- **`src/i18n/ui.js`** — every string of site chrome, per language. Missing keys fall back to English.
- **`src/i18n/utils.js`** — `useTranslations(lang)`, `localePath(lang, path)`, `absoluteUrl`, `formatDate`.
- **`src/i18n/posts.js`** — language and translation pairing. **A post's language is its folder, and its
  filename is the translation key**: `en/6-my-ideal-stack-in-2026.md` and `nl/6-my-ideal-stack-in-2026.md`
  are the same post in two languages. Renaming one half breaks the pairing silently.
- Pages exist twice (`src/pages/about.astro` and `src/pages/nl/about.astro`). The data-driven ones are
  thin wrappers around shared components (`BlogIndex.astro`, `BlogPostPage.astro`, `HomePage.astro`,
  `AboutPage.astro`) that take a `lang` prop; only the about-page prose is written out per language.
- Every page passes `alternates` (language code → path, or `null` when untranslated) into `BaseLayout`.
  That one object drives the canonical URL, the `hreflang` tags and the header switcher, which renders a
  language as disabled when its entry is `null`.
- Astro's built-in i18n gives routing and `Astro.currentLocale` only. It has **no** UI translation, and
  `Astro.preferredLocale` (browser language detection) does not work in static output — so there is
  deliberately no auto-redirect: the URL is the source of truth.
- Translating a post is optional. Without a Dutch file the post simply does not appear on `/nl/blog`.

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
- Tag filtering on `/blog` is plain vanilla JS in `BlogIndex.astro`'s `<script>` block, driven by `data-tags`
  attributes on `.post-item`. The five most-used tags show by default; the rest hide behind the `...` button.
  The one translated label it needs is passed in with `define:vars`.
- `ClientRouter` (view transitions) is enabled in `BaseHead.astro`, so islands re-initialise on navigation.
- Google Analytics `gtag` is inlined in `BaseHead.astro`.

## Known quirks

Permalinks used to be built by hand in each page, inconsistently (a stale `mitchels-blog/` subpath on three
pages, a double slash on `blog/[slug].astro`). They are now derived in one place: `BaseLayout.astro` takes the
current language's entry from `alternates` and runs it through `absoluteUrl()`. Pages no longer pass a
`permalink` prop — don't reintroduce one.
