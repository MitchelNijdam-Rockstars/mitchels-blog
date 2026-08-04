import { defaultLang, localeTags, ui } from './ui.js';

/**
 * Returns a `t(key)` lookup for the given language, falling back to the
 * default language when a key has not been translated yet.
 */
export function useTranslations(lang) {
	return function t(key) {
		return ui[lang]?.[key] ?? ui[defaultLang][key] ?? key;
	};
}

/**
 * Turns a language-agnostic path ('/', '/blog', '/blog/some-slug') into the
 * path for `lang`. The default language keeps the unprefixed URLs the site
 * has always used; other languages are prefixed ('/nl/blog').
 */
export function localePath(lang, path = '/') {
	const clean = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
	if (lang === defaultLang) {
		return clean || '/';
	}
	return `/${lang}${clean}`;
}

/** The other language — this site is bilingual, so there is exactly one. */
export function otherLang(lang) {
	return lang === 'en' ? 'nl' : 'en';
}

/**
 * Absolute URL for a path, used for canonical/OG metadata and hreflang.
 * `site` is `Astro.site`, which already ends in a slash.
 */
export function absoluteUrl(path, site) {
	return new URL(path, site).href;
}

/** '24 January 2026' / '24 januari 2026'. UTC so the day never shifts. */
export function formatDate(date, lang) {
	return new Date(date).toLocaleDateString(localeTags[lang], {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC',
	});
}
