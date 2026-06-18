/**
 * @quilltent/astro — Astro integration for QuillTent.
 *
 * Add `quilltent()` to your `astro.config` integrations. It injects the preview
 * and exit-preview routes. Content fetching uses `@quilltent/core` directly in
 * your pages (`.astro` SSR/SSG), which works without any integration.
 */

import type { AstroIntegration } from 'astro';
import { readEnv } from './internal/secret.js';

export interface QuillTentIntegrationOptions {
	/** Base path for injected routes. Defaults to "/api/quilltent". */
	basePath?: string;
}

export function quilltent(options: QuillTentIntegrationOptions = {}): AstroIntegration {
	const basePath = (options.basePath ?? '/api/quilltent').replace(/\/+$/, '');

	return {
		name: '@quilltent/astro',
		hooks: {
			'astro:config:setup': ({ injectRoute, logger }) => {
				injectRoute({
					pattern: `${basePath}/preview`,
					entrypoint: '@quilltent/astro/routes/preview',
					prerender: false,
				});
				injectRoute({
					pattern: `${basePath}/exit-preview`,
					entrypoint: '@quilltent/astro/routes/exit-preview',
					prerender: false,
				});

				if (!readEnv('QUILLTENT_PROJECT_ID') || !readEnv('QUILLTENT_CONTENT_KEY')) {
					logger.warn(
						'QUILLTENT_PROJECT_ID / QUILLTENT_CONTENT_KEY are not set. Set them before fetching content.',
					);
				}
				if (!readEnv('QUILLTENT_PREVIEW_SECRET')) {
					logger.warn(
						'QUILLTENT_PREVIEW_SECRET is not set. Draft preview routes will reject all requests until it is configured.',
					);
				}
			},
		},
	};
}

export default quilltent;

export { isPreview, getPreviewNode } from './preview.js';
