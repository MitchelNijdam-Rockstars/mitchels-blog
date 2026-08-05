---
name: new-blog
description: Scaffold a new blog post for this bilingual Astro blog — creates the markdown file in src/data/blog-posts/<lang>/ with valid frontmatter and the matching image folder under public/assets/blog/, and wires up images dropped into that folder. Use when asked to start, create, or scaffold a new blog post / article / draft, or to add images to an existing draft. For translating an existing post into the other language, use the translate-blog skill instead.
---

# New blog post

Creates an empty post skeleton and handles its images. Writing a *new* post is not part of this
skill.

Steps 1–6 scaffold the post. Step 7 wires up images and can be run on its own later, whenever the
user drops new files into an existing post's folder.

**If the user is asking for the Dutch or English version of a post that already exists, that is the
translate-blog skill, not this one** — it reuses the original's filename, date and tags instead of
interviewing for new ones.

## 1. Collect input

Ask the user for (in one question, unless already given in the prompt):

- **Language** — `en` or `nl`. Defaults to `en`; only ask when the user has not made it obvious.
- **Name / slug** — short kebab-case topic name, e.g. `is-low-code-back`. Used for the filename,
  the `slug` frontmatter field and the image folder.
- **Subjects** — comma-separated list, becomes `tags`.

Do not invent these. If the user only gave a topic sentence, propose a slug and tags and confirm.

Existing tags in use (prefer reusing over inventing near-duplicates):
`AI`, `angular`, `backend`, `blog`, `climate`, `ethics`, `java`, `kotlin`, `opinion`, `personal`,
`programming`, `spring-boot`. Check the current set if unsure:

```bash
grep -h '^tags:' src/data/blog-posts/*/*.md
```

If the user started from a topic rather than a slug, fold this into the step 2 interview and propose
the slug and tags alongside the title — do not ask two rounds of questions.

## 2. Interview for the title and description

Never derive the title or description from the slug alone — ask first. Two or three short questions
are enough; skip any the user already answered:

- What is the post about — what is the point you want to land?
- What is the angle: personal experience, opinion, comparison/tradeoffs, or explainer?
- Anything specific it should mention (a tool, a version, a number)?

Then **propose a title and description in chat** and wait for the user to accept or adjust them
before creating any file. Show them as a short block, not buried in prose:

```
title:       Is low code back... with AI?
description: Low code platforms have been around for a while, loved and hated. With the
             advancements of generative AI, low code platforms are back - but different.
```

Style to match, taken from the existing posts:

- **Title** — plain and concrete, sentence case, often a question (`Is low code back... with AI?`)
  or a possessive claim (`My ideal (full)stack in 2026`). No colons-with-subtitle unless it earns it,
  no clickbait, no title case.
- **Description** — one or two sentences, first person, sets up the question the post answers rather
  than summarising the conclusion. Roughly 100–180 characters.

Offer two title options when the direction is genuinely ambiguous. If the user rejects both, ask what
they had in mind instead of cycling through more guesses.

## 3. Determine the number prefix

Posts are prefixed with a sequence number, shared across languages. Take the highest existing prefix
in any language folder and add 1:

```bash
ls src/data/blog-posts/*/
```

`<N>` in the rest of this skill means that number. Note that the prefix is an authoring convention
only — it never appears in a URL. The URL comes from the `slug` field.

## 4. Compute the publish date

Three days from today, as an ISO date:

```bash
date -v+3d "+%Y-%m-%d"
```

The date is formatted per language at render time (`24 January 2026` / `24 januari 2026`), so never
write a human-readable date into the frontmatter. A translation keeps the *same* date as its
original.

## 5. Create the files

Create the image folder (empty for now; git will not track it until an image lands there). It is
named after the markdown filename and is **shared by both language versions** — a translation reuses
it rather than creating its own:

```bash
mkdir -p public/assets/blog/<N>-<name>
```

Create `src/data/blog-posts/<lang>/<N>-<name>.md` with exactly this frontmatter and nothing else:

```markdown
---
title: <agreed title from step 2>
slug: <name>
publishDate: <date from step 4>
description: <agreed description from step 2>
tags: [ <subjects, comma separated> ]
---
```

Rules for the frontmatter — all five fields are required by the Zod schema in
`src/content.config.js`, so none may be dropped:

- `title` — as agreed in step 2. Quote it (`title: "..."`) when it contains a colon.
- `slug` — the name from step 1, without the `<N>-` prefix. **Must be unique across all languages**:
  the content loader uses `slug` as the collection entry id, so a Dutch translation needs a genuinely
  Dutch slug (`mijn-ideale-stack-2026`), not a copy of the English one.
- `description` — as agreed in step 2. Use the block form when it runs past ~110 characters:
  ```markdown
  description: |
    First line of the description
    continued on the next line.
  ```

Only write `TODO` into a field if the user explicitly declined to settle it in step 2.

## 6. Report back

Tell the user:

- the path of the created markdown file and the image folder
- **where images go**, in one or two lines: drop them straight into
  `public/assets/blog/<N>-<name>/` (Finder, screenshot, export — any format), then say "process the
  images" and step 7 renames, converts and links them. Give the full folder path so it can be pasted
  into Finder's Go → Go to Folder.
- the URL the post will get: `/blog/<slug>` for English, `/nl/blog/<slug>` for Dutch
- any `TODO` fields still to fill in
- if only one language exists so far: that the language switcher will show the other one as
  unavailable until a file with the same name lands in the other language folder

Do not commit. When the user asks for a commit later, the convention is `Blog <N>: <topic>`.

## 7. Wire up images

Run this when the user has put files in the post's image folder and asks to process them. It also
works standalone for any older post — just resolve `<N>-<name>` from the post they mean.

One image folder serves both language versions, so **check which of them exist** before appending
anything:

```bash
ls src/data/blog-posts/*/<N>-<name>.md
```

**Do not ask the user to paste or drag images into the chat.** A pasted image arrives as an
attachment with no path on disk, so it cannot be copied into the repo — it only burns context. Files
in the folder (or an absolute path the user gives, e.g. something still in `~/Downloads`) are the
working input. If the user does paste one anyway, say this and ask them to drop it in the folder
instead.

1. **List what is there.**

   ```bash
   ls -la public/assets/blog/<N>-<name>/
   ```

   If the user named a source folder outside the repo instead, `cp` the files in first.

2. **Look at each image** with the Read tool. This is what makes the naming and alt text accurate
   rather than guessed. It costs some context, so for more than ~6 images say so and ask whether to
   look at all of them or have the user supply the names.

3. **Convert anything that is not `.webp`.** `cwebp` is installed:

   ```bash
   cwebp -q 80 public/assets/blog/<N>-<name>/input.png -o public/assets/blog/<N>-<name>/output.webp
   ```

   Delete the original only after confirming the `.webp` exists. Mention that
   [Squoosh](https://squoosh.app/editor) is still the manual route if the user wants to tune quality
   per image — `-q 80` is a sane default, not a house standard. Flag any result over ~300 KB.

4. **Rename to kebab-case, descriptive of the content** — not `screenshot-2026-08-03-at-14-32-11.png`.
   Match the existing convention: `camunda-parallel-gateway.webp`, `gemini-3-interface.webp`,
   `kotlin-vs-java.webp`. A header image is named after the post: `my-ideal-stack-2026-header.webp`.

5. **Append the image links at the bottom of the post**, under a temporary marker so they are easy to
   find and cut while writing:

   ```markdown
   <!-- images to place -->

   ![Camunda parallel gateway migration](/assets/blog/<N>-<name>/camunda-parallel-gateway.webp)
   ```

   Paths are absolute from the site root (`/assets/...`, no `public/` prefix). Alt text is a short
   plain description of what is in the image — see the existing posts. Never reposition or rewrite
   the user's existing prose; only append. If an image is already linked somewhere in the post, leave
   that line alone and do not duplicate it.

   **Append to every language version that exists**, each with alt text in that post's own language:
   the same `/assets/blog/<N>-<name>/…` path, `![Camunda parallel gateway migration]` in `en/` and
   `![Migratie van een Camunda parallel gateway]` in `nl/`. Skipping the Dutch file leaves its images
   silently missing.

6. **Report** the final filenames, anything converted, and remind the user to move the appended lines
   into position and delete the `<!-- images to place -->` marker before publishing.
