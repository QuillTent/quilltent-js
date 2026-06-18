/**
 * Core domain types for the QuillTent SDK.
 *
 * The REST contract these types describe lives in
 * `docs-v3/04-technical-architecture.md` (API & SDK Design).
 */

export type EntityType = 'singleton' | 'collection';

/**
 * Augmentable schema registry. The future `quilltent pull` codegen will use
 * TypeScript module augmentation to fill these maps, e.g.:
 *
 * ```ts
 * declare module "@quilltent/core" {
 *   interface QuillTentSchema {
 *     singletons: { "landing-page": LandingPage };
 *     collections: { blog: BlogEntry };
 *   }
 * }
 * ```
 *
 * Until then both maps are open records so untyped usage keeps working.
 */
export interface QuillTentSchema {
	singletons: Record<string, unknown>;
	collections: Record<string, unknown>;
}

export type SingletonId = keyof QuillTentSchema['singletons'] & string;
export type CollectionId = keyof QuillTentSchema['collections'] & string;

/** A single named, pre-computed image rendition stored in Cloudflare R2. */
export interface ImageVariant {
	/** Variant name, e.g. "hero", "thumbnail". */
	name: string;
	url: string;
	width: number;
	height: number;
	/** Output format, e.g. "webp". */
	format: string;
}

/** The image object returned by QuillTent for `image` fields. */
export interface ImageObject {
	id: string;
	alt: string | null;
	width: number;
	height: number;
	variants: ImageVariant[];
}

/** Metadata returned alongside every entity payload. */
export interface EntityMeta {
	entity_id: string;
	entity_type: EntityType;
	entry_slug: string | null;
	node_id: string;
	published: boolean;
	published_at: string | null;
	created_at: string;
}

/** Response envelope for a singleton or a single collection entry. */
export interface EntityResponse<T> {
	data: T;
	meta: EntityMeta;
}

/** Response envelope for a collection list query. */
export interface CollectionListResponse<T> {
	items: Array<EntityResponse<T>>;
	/** Opaque cursor for the next page, or `null` when exhausted. */
	cursor: string | null;
	/** Total number of entries matching the query. */
	total: number;
}

/** Options accepted by collection list queries. */
export interface CollectionListOptions {
	filter?: Record<string, string | number | boolean>;
	limit?: number;
	cursor?: string;
	/** Field key with optional leading `-` for descending order, e.g. "-created_at". */
	sort?: string;
	/** Restrict the returned field keys. */
	fields?: string[];
}

/** Discriminated argument shape for {@link getEntity}. */
export type GetEntityArgs =
	| {
			entity_type: 'singleton';
			entity_id: string;
			node_id?: string;
	  }
	| {
			entity_type: 'collection';
			entity_id: string;
			entry_slug: string;
			node_id?: string;
	  }
	| {
			entity_type: 'collection';
			entity_id: string;
			entry_slug?: undefined;
			options?: CollectionListOptions;
			node_id?: string;
	  };

/** Shape of a form submission payload sent to the QuillTent form inbox. */
export type FormResponseInput = Record<string, string | number | boolean | null | undefined>;

export interface SubmitFormResult {
	ok: true;
	id: string;
}
