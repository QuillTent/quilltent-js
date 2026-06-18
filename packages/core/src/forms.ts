/** Form inbox submission. The only write in the content SDK; uses POST. */

import { buildHeaders, QuillTentError, resolveConfig } from './config.js';
import type { RequestOptions } from './request.js';
import type { FormResponseInput, SubmitFormResult } from './types.js';

/**
 * Submit a form response to the QuillTent form inbox.
 *
 * Fields are sanitized server-side; unknown fields are stored with an
 * `unrecognised` flag rather than silently dropped.
 */
export async function submitFormResponse(
	formId: string,
	data: FormResponseInput,
	opts: RequestOptions = {},
): Promise<SubmitFormResult> {
	const config = resolveConfig(opts);
	const url = `${config.apiUrl}/forms/${encodeURIComponent(formId)}`;

	const fetchHeaders = opts.fetchOptions?.headers as Record<string, string> | undefined;

	let res: Response;
	try {
		res = await fetch(url, {
			...opts.fetchOptions,
			method: 'POST',
			headers: {
				...fetchHeaders,
				...buildHeaders(config),
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(data),
			signal: opts.signal ?? opts.fetchOptions?.signal,
		});
	} catch {
		throw new QuillTentError('Network error submitting form response.', {
			code: 'network_error',
		});
	}

	if (!res.ok) {
		throw new QuillTentError(`Form submission failed with status ${res.status}.`, {
			status: res.status,
			code: 'form_submit_failed',
		});
	}

	return (await res.json()) as SubmitFormResult;
}
