/**
 * Injected Astro endpoint: enables draft preview by validating the secret,
 * storing the previewed node id in a cookie, and redirecting to the path.
 * Secret is read from `QUILLTENT_PREVIEW_SECRET`.
 */

import type { APIRoute } from 'astro';
import { QT_PREVIEW_COOKIE } from '@quilltent/core';
import { isSafeLocalPath, readEnv, safeEqual } from '../internal/secret.js';

export const GET: APIRoute = async ({ request, cookies, redirect }) => {
	const url = new URL(request.url);
	const secret = url.searchParams.get('secret') ?? '';
	const nodeId = url.searchParams.get('node_id');
	const previewSlug = url.searchParams.get('preview_slug');

	const expected = readEnv('QUILLTENT_PREVIEW_SECRET') ?? '';
	if (!expected || !safeEqual(secret, expected)) {
		return new Response('Invalid preview secret.', { status: 401 });
	}
	if (!nodeId) {
		return new Response('Missing node_id.', { status: 400 });
	}
	if (!isSafeLocalPath(previewSlug)) {
		return new Response('Missing or invalid preview_slug.', { status: 400 });
	}

	cookies.set(QT_PREVIEW_COOKIE, nodeId, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 3600,
	});

	return redirect(previewSlug, 307);
};
