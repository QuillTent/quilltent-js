/**
 * Framework-agnostic preview primitives. Framework packages
 * (`@quilltent/nextjs`, `@quilltent/astro`) wrap these with their own
 * cookie/header access.
 */

/** Cookie name carrying the node id being previewed. */
export const QT_PREVIEW_COOKIE = 'qt-preview-node';

/**
 * Returns true when a preview node value is present.
 * Pass the value of the {@link QT_PREVIEW_COOKIE} cookie.
 */
export function isPreview(previewCookieValue?: string | null): boolean {
	return typeof previewCookieValue === 'string' && previewCookieValue.length > 0;
}

/**
 * Extract the previewed node id from a raw `Cookie` header string.
 * Returns `null` when not in preview.
 */
export function parsePreviewNode(cookieHeader?: string | null): string | null {
	if (!cookieHeader) return null;
	for (const part of cookieHeader.split(';')) {
		const [rawName, ...rawValue] = part.trim().split('=');
		if (rawName === QT_PREVIEW_COOKIE) {
			const value = decodeURIComponent(rawValue.join('='));
			return value.length > 0 ? value : null;
		}
	}
	return null;
}
