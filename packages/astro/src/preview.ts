/** Preview-state helpers for use inside `.astro` pages. */

import type { AstroCookies } from 'astro';
import { isPreview as isPreviewCore, QT_PREVIEW_COOKIE } from '@quilltent/core';

/** Whether the current request is viewing a preview node. */
export function isPreview(cookies: AstroCookies): boolean {
	return isPreviewCore(cookies.get(QT_PREVIEW_COOKIE)?.value);
}

/** The node id being previewed, or `null` when not in preview. */
export function getPreviewNode(cookies: AstroCookies): string | null {
	return cookies.get(QT_PREVIEW_COOKIE)?.value ?? null;
}
