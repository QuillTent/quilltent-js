/** Injected Astro endpoint: clears the preview cookie and returns to the site. */

import type { APIRoute } from 'astro';
import { QT_PREVIEW_COOKIE } from '@quilltent/core';

export const GET: APIRoute = async ({ cookies, redirect }) => {
	cookies.delete(QT_PREVIEW_COOKIE, { path: '/' });
	return redirect('/', 307);
};
