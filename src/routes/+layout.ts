import { setLocale } from '$lib/paraglide/runtime';
import type { LayoutLoad } from './$types';

// Enable prerender for static build
export const prerender = true;

// Always use trailing slash (generates /en/index.html instead of en.html)
export const trailingSlash = 'always';

// Initialize locale from URL during SSR/prerender
export const load: LayoutLoad = async ({ url }) => {
	const locale = url.pathname.startsWith('/en') ? 'en' : 'cs';
	// reload: false – otherwise paraglide (cookie strategy) reloads the page in the
	// browser whenever the locale changes, so the language switcher flickers (#54)
	setLocale(locale, { reload: false });
	return {};
};
