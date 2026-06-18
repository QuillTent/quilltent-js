# @quilltent/core

Framework-agnostic SDK for [QuillTent](https://quilltent.com), the client-safe headless CMS built for developer-to-client handoff. Works in any Node.js 20+ or Deno runtime with zero dependencies.

> Early development (v0.x). The public API may change before v1.

## Install

```bash
npm install @quilltent/core
```

## Setup

Set these environment variables (the developer gets them from the QuillTent dashboard):

```bash
QUILLTENT_PROJECT_ID="..."
QUILLTENT_CONTENT_KEY="..."
# optional, defaults to https://api.quilltent.com/v1
QUILLTENT_API_URL="..."
```

## Usage

```ts
import { getSingleton, getCollectionItems, getCollectionItemBySlug } from '@quilltent/core';

const home = await getSingleton('landing-page');
const posts = await getCollectionItems('blog', { limit: 10, sort: '-created_at' });
const post = await getCollectionItemBySlug('blog', 'my-first-post');
```

Or the unified fetcher:

```ts
import { getEntity } from '@quilltent/core';

const home = await getEntity({ entity_type: 'singleton', entity_id: 'landing-page' });
```

## Also exports

- `submitFormResponse(formId, data)` — form inbox submission
- `resolveLink(href, { baseUrl })` — internal/external link resolution
- `buildImageAttributes(image)` — `srcset` builder for QuillTent images
- `walkLexical`, `lexicalToPlainText`, `getTextFormatFlags` — rich-text helpers
- `isPreview`, `parsePreviewNode`, `QT_PREVIEW_COOKIE` — preview primitives

## License

MIT
