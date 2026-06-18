/** Internal HTTP layer. All content reads are GET requests for cacheability. */

import { buildHeaders, QuillTentError, resolveConfig, type ClientOverrides } from './config.js';

export interface RequestOptions extends ClientOverrides {
	/** Abort signal forwarded to `fetch`. */
	signal?: AbortSignal;
	/**
	 * Extra `fetch` init merged into the request. Useful for framework cache
	 * hints, e.g. Next.js `{ next: { tags: ["..."] } }`. Auth headers cannot be
	 * overridden.
	 */
	fetchOptions?: RequestInit;
}

export async function requestJson<T>(
	path: string,
	query: URLSearchParams,
	opts: RequestOptions = {},
): Promise<T> {
	const config = resolveConfig(opts);
	const qs = query.toString();
	const url = `${config.apiUrl}${path}${qs ? `?${qs}` : ''}`;

	const fetchHeaders = opts.fetchOptions?.headers as Record<string, string> | undefined;

	const init: RequestInit = {
		method: 'GET',
		...opts.fetchOptions,
		headers: { ...fetchHeaders, ...buildHeaders(config) },
		signal: opts.signal ?? opts.fetchOptions?.signal,
	};

	let res: Response;
	try {
		res = await fetch(url, init);
	} catch {
		throw new QuillTentError(`Network error requesting ${path}.`, {
			code: 'network_error',
		});
	}

	if (!res.ok) {
		if (res.status === 404) {
			throw new QuillTentError(`Content not found: ${path}.`, {
				status: 404,
				code: 'not_found',
			});
		}
		throw new QuillTentError(`QuillTent request failed with status ${res.status}.`, {
			status: res.status,
			code: 'request_failed',
		});
	}

	try {
		return (await res.json()) as T;
	} catch {
		throw new QuillTentError('QuillTent returned an invalid JSON response.', {
			code: 'invalid_json',
		});
	}
}
