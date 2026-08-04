import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Posts live in a folder per language: src/data/blog-posts/<lang>/<N>-<name>.md
// The language and the translation pairing both come from that path — see src/i18n/posts.js.
const posts = defineCollection({
	loader: glob({ pattern: "**/*.md", base: "./src/data/blog-posts" }),
	schema: z.object({
		title: z.string(),
		slug: z.string(),
		publishDate: z.coerce.date(),
		description: z.string(),
		tags: z.array(z.string()),
	}),
});

export const collections = { posts };
