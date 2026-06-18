/**
 * Link resolution for rich text. Internal links are stored as path-only;
 * external links are stored as full URLs. `resolveLink` produces an absolute
 * URL when a `baseUrl` is supplied (needed for OG tags, sitemaps, JSON-LD).
 */

const ABSOLUTE_OR_SPECIAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#|mailto:|tel:)/i;

export interface ResolveLinkOptions {
	/** Site origin, e.g. "https://example.com". Falls back to `QUILLTENT_SITE_URL`. */
	baseUrl?: string;
}

/** Returns true when the value is an external URL or special scheme. */
export function isExternalLink(href: string): boolean {
	return ABSOLUTE_OR_SPECIAL.test(href.trim());
}

function readSiteUrl(): string | undefined {
	if (typeof process !== 'undefined' && process.env) {
		return process.env.QUILLTENT_SITE_URL;
	}
	return undefined;
}

function trimTrailingSlash(url: string): string {
	return url.endsWith('/') ? url.slice(0, -1) : url;
}

/**
 * Resolve a stored link to a usable href.
 *
 * - External URLs and special schemes (mailto/tel/#) are returned unchanged.
 * - Internal paths get a leading slash and, when a base URL is available, are
 *   returned as absolute URLs. Without a base URL the relative path is returned.
 */
export function resolveLink(href: string, options: ResolveLinkOptions = {}): string {
	const value = href.trim();
	if (isExternalLink(value)) return value;

	const path = value.startsWith('/') ? value : `/${value}`;
	const baseUrl = options.baseUrl ?? readSiteUrl();
	return baseUrl ? `${trimTrailingSlash(baseUrl)}${path}` : path;
}
