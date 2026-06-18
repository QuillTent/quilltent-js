/**
 * Content fetchers for the Next.js App Router. The common helpers are wrapped
 * in React `cache()` so repeated calls within a single request are deduped.
 * `getEntity` and `batchGet` are re-exported raw to preserve their overloads.
 */

import { cache } from 'react';
import {
	getSingleton as getSingletonCore,
	getCollectionItems as getCollectionItemsCore,
	getCollectionItemBySlug as getCollectionItemBySlugCore,
} from '@quilltent/core';

export const getSingleton = cache(getSingletonCore);
export const getCollectionItems = cache(getCollectionItemsCore);
export const getCollectionItemBySlug = cache(getCollectionItemBySlugCore);

export { getEntity, batchGet } from '@quilltent/core';
