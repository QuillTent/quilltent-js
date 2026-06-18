/** @quilltent/core — framework-agnostic SDK for the QuillTent headless CMS. */

export {
	QuillTentError,
	resolveConfig,
	buildHeaders,
	type QuillTentConfig,
	type ClientOverrides,
} from './config.js';

export { type RequestOptions } from './request.js';

export {
	getEntity,
	getSingleton,
	getCollectionItems,
	getCollectionItemBySlug,
	batchGet,
} from './get-entity.js';

export { submitFormResponse } from './forms.js';

export { resolveLink, isExternalLink, type ResolveLinkOptions } from './links.js';

export { QT_PREVIEW_COOKIE, isPreview, parsePreviewNode } from './preview.js';

export { buildImageAttributes, type ImageAttributes, type BuildImageOptions } from './image.js';

export {
	walkLexical,
	lexicalToPlainText,
	getTextFormatFlags,
	isTextNode,
	type LexicalEditorState,
	type LexicalRoot,
	type LexicalNode,
	type LexicalTextNode,
	type LexicalElementNode,
	type TextFormatFlags,
} from './lexical.js';

export type {
	EntityType,
	QuillTentSchema,
	SingletonId,
	CollectionId,
	ImageObject,
	ImageVariant,
	EntityMeta,
	EntityResponse,
	CollectionListResponse,
	CollectionListOptions,
	GetEntityArgs,
	FormResponseInput,
	SubmitFormResult,
} from './types.js';
