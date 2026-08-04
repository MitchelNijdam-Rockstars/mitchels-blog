---
name: review-blog
description: Give blunt editorial feedback on a blog post in src/data/blog-posts/ — a 1-10 performance rating, what works, an honest take on what doesn't, and ranked suggestions for clarity, flow, engagement and grammar. Review only, never edits the post. Use when asked to review, critique or give feedback on a post or draft.
---

# Review a blog post

Editorial feedback only. This skill **never changes the post** — see the hard rule at the bottom.

## 1. Pick the post

If the user already named a post in the prompt (a slug, a number prefix, a title, or "the latest one"),
resolve it and skip to step 2. Otherwise list the three most recent:

```bash
for f in $(ls src/data/blog-posts/*/*.md | sort -rV | head -3); do grep -H -E '^(title|publishDate):' "$f"; done
```

Posts live in a folder per language (`en/`, `nl/`). Include the language in the list when both
versions of a post exist, and review the language the user asked for — a Dutch post is judged as
Dutch writing, not as a translation of the English one.

Present them as a numbered list, newest first, so the user can answer with just `1`:

```
1. My ideal (full)stack in 2026 — 2026-01-24 (en/6-my-ideal-stack-in-2026.md)
2. Is low code back... with AI? — 2025-12-18 (en/5-is-low-code-back.md)
3. Camunda tradeoffs — 2025-07-02 (en/4-camunda-tradeoffs.md)
```

Add one line offering older posts if none of the three is the one they meant. Ask nothing else — one
question, then wait.

## 2. Read for context, not just the post

Read the chosen post **and the two most recent other posts in the same language**. The other two
are the voice baseline: Mitchel writes in the first person, plain and concrete, opinionated, with real
examples and numbers. In English posts he is a Dutch native writing a second language, so watch for
literal translations of Dutch idiom; in Dutch posts watch for the opposite — unnecessary anglicisms
where a normal Dutch word exists. Reviewing without that baseline produces generic blog advice.

Use the baseline to judge, not to homogenise:

- "This paragraph doesn't sound like you — your other posts would have said X" is a valid finding.
- So is the reverse: a habit repeated across all the posts that is worth breaking.
- Do not suggest a change purely because the other posts do it differently. Say why it is better here.

Ignore anything under a `<!-- images to place -->` marker — those are staged image links, not prose.

## 3. Rules for the feedback

**Be blunt.** The "what is bad" section is the point of this exercise. No hedging, no compliment
sandwiches, no softening a real structural problem into a style nitpick. Praise only what is
genuinely good.

**Anchor every suggestion.** Each one quotes the actual text and cites its line number in the markdown
file, so it can be acted on without hunting:

```
- **L42** — "the quoted sentence, or its first ~10 words…" → what is wrong, and the concrete fix.
```

A suggestion that cannot point at a specific line belongs in **Overall feedback**, not in one of the
four anchored sections.

**Cap and rank.** Maximum 5 suggestions per section, ordered by impact — biggest first. If a section
has nothing worth flagging, write `Nothing worth flagging.` and move on. Do not pad a section to reach
five, and do not let grammar nitpicks crowd out a broken argument.

**No rewrites.** Suggestions, not replacement prose. A short "e.g. …" fragment showing the fix is
fine; a rewritten paragraph or section is not.

## 4. Output format

Write the review in chat, in exactly this shape:

```markdown
## Performance Rating: x/10

**Fix this first:** one sentence — the single highest-impact change.

## What is good

## What is bad (honest take)

## Title, description and hook

The `title` and `description` frontmatter and the first two sentences of the body — the part that
decides whether the post gets read at all. Judge each: does the title make someone click, does the
description set up a question rather than summarise the conclusion, does the opening earn the next
paragraph? Give a concrete alternative for any that miss.

## Suggestions for improvement

**Overall feedback (general)**
1. suggestion 1
2. suggestion 2

**Clarity**
1. **L12** — "quote…" → fix
2. suggestion 2

**Flow**
1. suggestion 1
2. suggestion 2

**Engagement**
1. suggestion 1
2. suggestion 2

**Grammar**
1. suggestion 1
2. suggestion 2
```

Under **Grammar**, watch specifically for Dutch-influenced English: false friends, calqued idioms,
comma splices where Dutch would take a comma, and `actually` / `eventually` / `sympathetic` used in
the Dutch sense.

## 5. Hard rule: change nothing

This skill is read-only. Do not use Edit or Write on the post, do not fix a typo "while you're in
there", do not create a review file, and do not commit. The review goes in the chat response and
nowhere else.

If the user asks for the fixes to be applied afterwards, that is a new request — fine to do, but only
once they have asked, and only for the suggestions they picked.
