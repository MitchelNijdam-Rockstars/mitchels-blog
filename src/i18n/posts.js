import { getCollection } from 'astro:content';
import { defaultLang } from './ui.js';
import { localePath } from './utils.js';

const BASE = 'src/data/blog-posts/';

// Posts are stored as src/data/blog-posts/<lang>/<N>-<name>.md. The folder is the
// language and the filename is the translation key, so en/6-my-ideal-stack-in-2026.md
// and nl/6-my-ideal-stack-in-2026.md are the same post in two languages even though
// their `slug` frontmatter (and therefore their URL) differs.
//
// Note this reads `filePath`, not `id`: the glob loader uses the `slug` frontmatter
// as the entry id, which means the id says nothing about the folder — and that two
// language versions of a post must never share the same slug.
function parsePath(post) {
	const index = post.filePath.indexOf(BASE);
	const relative = index === -1 ? post.filePath : post.filePath.slice(index + BASE.length);
	const [first, ...rest] = relative.split('/');

	if (rest.length === 0) {
		// A post sitting directly in blog-posts/ — treat it as the default language.
		return { lang: defaultLang, key: first.replace(/\.mdx?$/, '') };
	}

	return { lang: first, key: rest.join('/').replace(/\.mdx?$/, '') };
}

export function langOf(post) {
	return parsePath(post).lang;
}

export function keyOf(post) {
	return parsePath(post).key;
}

/** All posts in one language, newest first. */
export async function getPosts(lang) {
	const all = await getCollection('posts');
	return all
		.filter((post) => langOf(post) === lang)
		.sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());
}

/** The same post in `lang`, or undefined when it has not been translated. */
export async function getTranslation(post, lang) {
	if (langOf(post) === lang) return post;
	const all = await getCollection('posts');
	const key = keyOf(post);
	return all.find((other) => langOf(other) === lang && keyOf(other) === key);
}

export function postPath(post) {
	return localePath(langOf(post), `/blog/${post.data.slug}`);
}
