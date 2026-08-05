---
name: translate-blog
description: Translate an existing blog post to its missing language counterpart (English <-> Dutch) for this bilingual Astro blog. Detects which posts exist in only one language, asks which one to translate when there is more than one candidate, and translates straight away when there is only one. Use when asked to translate a post, add the Dutch/English version of a post, or "translate the blog" without naming which one.
---

# Translate a blog post

Mitchel writes a post in whichever language it started in, then uses this skill to produce a first
draft in the other language for him to review and rewrite into his own wording. This skill never
touches the source post, and always says plainly that the output is a first pass.

## 1. Find candidates

If the user already named a specific post (a slug, a number prefix, a title, or "the latest one"),
resolve it directly and skip to step 2 — the search below is only for when they haven't said which.

Otherwise diff the two language folders by filename, since the filename is the pairing key:

```bash
comm -3 <(cd src/data/blog-posts/en && ls *.md | sort) <(cd src/data/blog-posts/nl && ls *.md | sort)
```

Lines with no leading tab exist only in `en/` (need an `nl/` translation). Lines with a leading tab
exist only in `nl/` (need an `en/` translation). Filenames that appear in both folders already have
both languages — not candidates.

- **Zero candidates**: tell the user every post already has both languages and stop.
- **One candidate**: translate it, no question asked.
- **More than one**: list them, newest first, and ask which one — one question, then wait:

  ```
  1. What is a developer worth? — 2026-08-01 (7-what-is-a-developer-worth.md — nl only, needs en)
  2. My ideal (full)stack in 2026 — 2026-01-24 (6-my-ideal-stack-in-2026.md — en only, needs nl)
  ```

  Pull title and date with:

  ```bash
  grep -H -E '^(title|publishDate):' src/data/blog-posts/*/<filename>
  ```

## 2. Resolve source and target language

Source = the folder the file is currently in. Target = the other one.

**If a file with the same name already exists in the target folder**, this post is not actually
untranslated — stop and confirm with the user before overwriting it. A regenerated translation would
discard whatever wording they already reviewed and edited in, which is the whole point of the review
step this skill exists to feed.

## 3. Read for source material and voice baseline

Read the source post in full — this is the material being translated.

Also read the **two most recent existing posts in the target language** as the voice baseline. If
fewer than two exist in the target language (likely early on for Dutch), fall back to the two most
recent in the source language instead, but keep judging the output as writing in the target language,
not as a literal rendering.

## 4. Create the file

`src/data/blog-posts/<target-lang>/<SAME-FILENAME>.md` — the filename must match the source exactly,
character for character. That filename is the translation key `src/i18n/posts.js` uses to pair the
two versions; a mismatch breaks the pairing silently and the language switcher will not link them.
The image folder is shared between languages, so there is nothing to create there.

Never modify the source file.

## 5. Frontmatter

| Field | Rule |
|---|---|
| `title` | Translate. Keep any emoji. Quote the value if it contains a colon. |
| `slug` | Translate into a natural slug in the target language, kebab-case. **Must not collide with any existing slug in either language** — `slug` is the collection entry id. Check before writing: `grep -h '^slug:' src/data/blog-posts/*/*.md` |
| `publishDate` | Copy unchanged. ISO format (`2026-01-24`) — never a human-readable date. |
| `description` | Translate. Keep the `description: \|` block form if the source uses it. |
| `tags` | Copy unchanged. Tags are shared technical labels (`kotlin`, `spring-boot`, `opinion`), not prose — translating them would split the tag filter into two disjoint sets. |

## 6. Body

Keep the structure identical to the source: same heading levels and order, same paragraph breaks,
lists and blockquotes, so the two versions stay diffable.

- **Images** reference the *same* absolute path as the source
  (`/assets/blog/<N>-<name>/image.webp`) — the folder is shared, do not copy files or create a new
  one. Translate only the alt text.
- **Code blocks** are untouched, including comments and string literals. Keep the language tag on the
  fence.
- **Links** keep the URL as-is; translate the link text.
- **Verbatim quotations from external sources** (e.g. the Wikipedia definition quoted in
  `2-syntactic-sugar.md`) stay in their original language — translating someone else's quoted words
  misrepresents the source. Translate the prose around them.

## 7. Voice

Mitchel is a Dutch native. Which direction you're translating changes what "sounds like him" means:

**English → Dutch** — this is restoring his first language, not producing a formal translation:

- Address the reader as **"je"**, never "u".
- Keep the English terms Dutch developers actually say out loud: deployment, pipeline, low code,
  tradeoff, framework, stack, backend. Forcing Dutch equivalents reads as stilted.
- Conversely, don't reach for an anglicism where plain Dutch already does the job — "afwegingen", not
  "tradeoffs", inside an otherwise plain Dutch sentence.

**Dutch → English** — match the voice already established in his English posts (the baseline from
step 3), since English is his second language and previous posts already found the register:

- Plain, concrete, direct — don't drift formal just because it's a translation.
- Keep the same technical vocabulary in English either way (it already was).

Both directions:

- First person, opinionated. Keep the jokes and the asides.
- Don't render idiom word for word — rewrite the sentence the way a native speaker of the target
  language would actually say it.
- Match the sentence rhythm of the source: short punchy sentences stay short.

## 8. Verify

```bash
npm run build
```

Confirm it emits a `/<target-path>/blog/<slug>/index.html` line for the new post (no `/nl/` prefix for
English) and does not warn about duplicate collection ids — that warning means two posts share a slug.

## 9. Report back

- The new file's path and the URL it will get.
- That the language switcher now links the two versions.
- **State plainly that this is a first-pass translation for Mitchel to review and rewrite into his
  own wording** — that review is the point, not an afterthought.

Do not commit. The commit convention, when asked, is `Blog <N>: <topic>`.
