/**
 * Draft preview route factories. Enable preview (sets Draft Mode + the
 * `qt-preview-node` cookie) and exit preview. Mount as `GET` exports.
 */

import { cookies, draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { QT_PREVIEW_COOKIE } from '@quilltent/core';
import { isSafeLocalPath, safeEqual } from './internal/secret.js';

export interface PreviewRouteOptions {
	/** Shared secret; compare against the `secret` query parameter. */
	secret: string;
}

/**
 * Create a `GET` handler that validates the preview secret, enables Draft Mode,
 * stores the previewed node id, and redirects to the previewed path.
 *
 * ```ts
 * // app/api/quilltent/preview/route.ts
 * import { createPreviewRoute } from "@quilltent/nextjs";
 * export const GET = createPreviewRoute({ secret: process.env.QUILLTENT_PREVIEW_SECRET! });
 * ```
 */
export function createPreviewRoute(
	options: PreviewRouteOptions,
): (request: Request) => Promise<Response> {
	return async function GET(request: Request): Promise<Response> {
		const url = new URL(request.url);
		const secret = url.searchParams.get('secret') ?? '';
		const nodeId = url.searchParams.get('node_id');
		const previewSlug = url.searchParams.get('preview_slug');

		if (!options.secret || !safeEqual(secret, options.secret)) {
			return new Response('Invalid preview secret.', { status: 401 });
		}
		if (!nodeId) {
			return new Response('Missing node_id.', { status: 400 });
		}
		if (!isSafeLocalPath(previewSlug)) {
			return new Response('Missing or invalid preview_slug.', { status: 400 });
		}

		const draft = await draftMode();
		draft.enable();

		const cookieStore = await cookies();
		cookieStore.set(QT_PREVIEW_COOKIE, nodeId, {
			httpOnly: true,
			sameSite: 'lax',
			path: '/',
			maxAge: 3600,
		});

		redirect(previewSlug);
	};
}

export interface ExitPreviewRouteOptions {
	/** Where to send the user after leaving preview. Defaults to "/". */
	redirectTo?: string;
}

/**
 * Create a `GET` handler that disables Draft Mode and clears the preview cookie.
 *
 * ```ts
 * // app/api/quilltent/exit-preview/route.ts
 * import { createExitPreviewRoute } from "@quilltent/nextjs";
 * export const GET = createExitPreviewRoute();
 * ```
 */
export function createExitPreviewRoute(
	options: ExitPreviewRouteOptions = {},
): (request: Request) => Promise<Response> {
	const redirectTo = isSafeLocalPath(options.redirectTo ?? null)
		? (options.redirectTo as string)
		: '/';

	return async function GET(_request: Request): Promise<Response> {
		const draft = await draftMode();
		draft.disable();

		const cookieStore = await cookies();
		cookieStore.delete(QT_PREVIEW_COOKIE);

		redirect(redirectTo);
	};
}
