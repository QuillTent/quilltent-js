/**
 * On-demand revalidation route factory. Mount the returned handler at
 * `app/api/quilltent/revalidate/route.ts` as the `POST` export.
 */

import { revalidatePath, revalidateTag } from 'next/cache';
import { safeEqual } from './internal/secret.js';

export interface RevalidateRouteOptions {
	/** Shared secret; compare against the `x-quilltent-secret` request header. */
	secret: string;
	/**
	 * cacheLife profile passed to `revalidateTag` (Next.js 16+ requires it).
	 * Defaults to "max" for stale-while-revalidate behavior, recommended for
	 * webhook-driven invalidation.
	 */
	tagProfile?: string;
}

interface RevalidatePayload {
	paths?: string[];
	tags?: string[];
}

/**
 * Create a `POST` handler that revalidates the paths and tags sent by the
 * QuillTent revalidation webhook.
 *
 * ```ts
 * // app/api/quilltent/revalidate/route.ts
 * import { createRevalidateRoute } from "@quilltent/nextjs";
 * export const POST = createRevalidateRoute({ secret: process.env.QUILLTENT_REVALIDATE_SECRET! });
 * ```
 */
export function createRevalidateRoute(
	options: RevalidateRouteOptions,
): (request: Request) => Promise<Response> {
	const tagProfile = options.tagProfile ?? 'max';

	return async function POST(request: Request): Promise<Response> {
		const provided = request.headers.get('x-quilltent-secret') ?? '';
		if (!options.secret || !safeEqual(provided, options.secret)) {
			return Response.json({ revalidated: false, error: 'invalid_secret' }, { status: 401 });
		}

		let payload: RevalidatePayload;
		try {
			payload = (await request.json()) as RevalidatePayload;
		} catch {
			return Response.json({ revalidated: false, error: 'invalid_payload' }, { status: 400 });
		}

		const paths = Array.isArray(payload.paths) ? payload.paths : [];
		const tags = Array.isArray(payload.tags) ? payload.tags : [];

		for (const path of paths) {
			if (typeof path === 'string' && path.length > 0) revalidatePath(path);
		}
		for (const tag of tags) {
			if (typeof tag === 'string' && tag.length > 0) {
				revalidateTag(tag, tagProfile);
			}
		}

		return Response.json({ revalidated: true, paths, tags, now: Date.now() });
	};
}
