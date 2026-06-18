/**
 * @quilltent/nextjs — Next.js (App Router) integration for QuillTent.
 *
 * Server utilities live here. React components are exported from
 * `@quilltent/nextjs/components`.
 */

export {
	getEntity,
	getSingleton,
	getCollectionItems,
	getCollectionItemBySlug,
	batchGet,
} from './get-entity.js';

export { createRevalidateRoute, type RevalidateRouteOptions } from './revalidate.js';

export {
	createPreviewRoute,
	createExitPreviewRoute,
	type PreviewRouteOptions,
	type ExitPreviewRouteOptions,
} from './preview.js';

export { isPreview, getPreviewNode } from './is-preview.js';

// Re-export commonly used core primitives for convenience.
export {
	QuillTentError,
	resolveLink,
	buildImageAttributes,
	submitFormResponse,
	type ImageObject,
	type EntityResponse,
	type CollectionListResponse,
} from '@quilltent/core';
