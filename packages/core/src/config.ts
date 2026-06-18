/**
 * Client configuration and request plumbing.
 *
 * Credentials are read from the environment by default
 * (`QUILLTENT_PROJECT_ID`, `QUILLTENT_CONTENT_KEY`, optional `QUILLTENT_API_URL`)
 * and can be overridden per call for testing or multi-project usage.
 */

const DEFAULT_API_URL = 'https://api.quilltent.com/v1';

export interface QuillTentConfig {
	projectId: string;
	contentKey: string;
	/** Base REST URL without a trailing slash. */
	apiUrl: string;
}

export interface ClientOverrides {
	projectId?: string;
	contentKey?: string;
	apiUrl?: string;
}

/** Error thrown for any failed QuillTent request. Never leaks the content key. */
export class QuillTentError extends Error {
	readonly status: number;
	readonly code: string;

	constructor(message: string, options: { status?: number; code?: string } = {}) {
		super(message);
		this.name = 'QuillTentError';
		this.status = options.status ?? 0;
		this.code = options.code ?? 'quilltent_error';
	}
}

function readEnv(key: string): string | undefined {
	// Guard for runtimes without `process` (edge/workers may inject differently).
	if (typeof process !== 'undefined' && process.env) {
		return process.env[key];
	}
	return undefined;
}

function trimTrailingSlash(url: string): string {
	return url.endsWith('/') ? url.slice(0, -1) : url;
}

/** Resolve effective config from overrides then environment. Throws if incomplete. */
export function resolveConfig(overrides: ClientOverrides = {}): QuillTentConfig {
	const projectId = overrides.projectId ?? readEnv('QUILLTENT_PROJECT_ID');
	const contentKey = overrides.contentKey ?? readEnv('QUILLTENT_CONTENT_KEY');
	const apiUrl = overrides.apiUrl ?? readEnv('QUILLTENT_API_URL') ?? DEFAULT_API_URL;

	if (!projectId) {
		throw new QuillTentError(
			'Missing QuillTent project id. Set QUILLTENT_PROJECT_ID or pass `projectId`.',
			{ code: 'missing_project_id' },
		);
	}
	if (!contentKey) {
		throw new QuillTentError(
			'Missing QuillTent content key. Set QUILLTENT_CONTENT_KEY or pass `contentKey`.',
			{ code: 'missing_content_key' },
		);
	}

	return { projectId, contentKey, apiUrl: trimTrailingSlash(apiUrl) };
}

export function buildHeaders(config: QuillTentConfig): Record<string, string> {
	return {
		Authorization: `Bearer ${config.contentKey}`,
		'X-QuillTent-Project': config.projectId,
		Accept: 'application/json',
	};
}
