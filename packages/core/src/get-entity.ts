/**
 * Content fetching. A single unified `getEntity()` plus ergonomic helpers.
 * All reads are GET under the hood so they stay CDN- and framework-cacheable.
 */

import { requestJson, type RequestOptions } from './request.js';
import type {
	CollectionListOptions,
	CollectionListResponse,
	EntityResponse,
	GetEntityArgs,
} from './types.js';

function encodeSegment(value: string): string {
	return encodeURIComponent(value);
}

function buildListQuery(
	options: CollectionListOptions | undefined,
	nodeId: string | undefined,
): URLSearchParams {
	const query = new URLSearchParams();
	if (nodeId) query.set('node_id', nodeId);
	if (!options) return query;

	if (typeof options.limit === 'number') {
		query.set('limit', String(options.limit));
	}
	if (options.cursor) query.set('cursor', options.cursor);
	if (options.sort) query.set('sort', options.sort);
	if (options.fields && options.fields.length > 0) {
		query.set('fields', options.fields.join(','));
	}
	if (options.filter) {
		for (const [key, value] of Object.entries(options.filter)) {
			query.set(`filter[${key}]`, String(value));
		}
	}
	return query;
}

async function runGetEntity<T>(
	args: GetEntityArgs,
	opts: RequestOptions,
): Promise<EntityResponse<T> | CollectionListResponse<T>> {
	const entityId = encodeSegment(args.entity_id);

	if (args.entity_type === 'singleton') {
		const query = new URLSearchParams();
		if (args.node_id) query.set('node_id', args.node_id);
		return requestJson<EntityResponse<T>>(`/singletons/${entityId}`, query, opts);
	}

	if (args.entry_slug) {
		const query = new URLSearchParams();
		if (args.node_id) query.set('node_id', args.node_id);
		return requestJson<EntityResponse<T>>(
			`/collections/${entityId}/entries/${encodeSegment(args.entry_slug)}`,
			query,
			opts,
		);
	}

	const options = 'options' in args ? args.options : undefined;
	const query = buildListQuery(options, args.node_id);
	return requestJson<CollectionListResponse<T>>(`/collections/${entityId}`, query, opts);
}

// Singleton -> single entity.
export function getEntity<T = unknown>(
	args: { entity_type: 'singleton'; entity_id: string; node_id?: string },
	opts?: RequestOptions,
): Promise<EntityResponse<T>>;
// Collection entry -> single entity.
export function getEntity<T = unknown>(
	args: {
		entity_type: 'collection';
		entity_id: string;
		entry_slug: string;
		node_id?: string;
	},
	opts?: RequestOptions,
): Promise<EntityResponse<T>>;
// Collection list -> paginated list.
export function getEntity<T = unknown>(
	args: {
		entity_type: 'collection';
		entity_id: string;
		entry_slug?: undefined;
		options?: CollectionListOptions;
		node_id?: string;
	},
	opts?: RequestOptions,
): Promise<CollectionListResponse<T>>;
export function getEntity<T = unknown>(
	args: GetEntityArgs,
	opts: RequestOptions = {},
): Promise<EntityResponse<T> | CollectionListResponse<T>> {
	return runGetEntity<T>(args, opts);
}

/** Fetch a singleton entity. */
export function getSingleton<T = unknown>(
	entityId: string,
	params: { node_id?: string } = {},
	opts: RequestOptions = {},
): Promise<EntityResponse<T>> {
	return runGetEntity<T>(
		{ entity_type: 'singleton', entity_id: entityId, node_id: params.node_id },
		opts,
	) as Promise<EntityResponse<T>>;
}

/** Fetch a paginated list of collection entries. */
export function getCollectionItems<T = unknown>(
	entityId: string,
	options: CollectionListOptions = {},
	opts: RequestOptions = {},
): Promise<CollectionListResponse<T>> {
	return runGetEntity<T>(
		{ entity_type: 'collection', entity_id: entityId, options },
		opts,
	) as Promise<CollectionListResponse<T>>;
}

/** Fetch a single collection entry by its slug. */
export function getCollectionItemBySlug<T = unknown>(
	entityId: string,
	entrySlug: string,
	params: { node_id?: string } = {},
	opts: RequestOptions = {},
): Promise<EntityResponse<T>> {
	return runGetEntity<T>(
		{
			entity_type: 'collection',
			entity_id: entityId,
			entry_slug: entrySlug,
			node_id: params.node_id,
		},
		opts,
	) as Promise<EntityResponse<T>>;
}

/**
 * Fetch several entities concurrently in one call. Each request is independent;
 * the returned array matches the input order.
 */
export function batchGet<T = unknown>(
	requests: GetEntityArgs[],
	opts: RequestOptions = {},
): Promise<Array<EntityResponse<T> | CollectionListResponse<T>>> {
	return Promise.all(requests.map(request => runGetEntity<T>(request, opts)));
}
