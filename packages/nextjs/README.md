# @quilltent/nextjs

Next.js (App Router) integration for [QuillTent](https://quilltent.com). Built on `@quilltent/core`.

> Early development (v0.x). Requires Next.js 15+ (tested on 16) and React 18.3+.

## Install

```bash
npm install @quilltent/nextjs @quilltent/core
```

## Content fetching

Helpers are wrapped in React `cache()` for per-request deduplication:

```ts
import { getSingleton, getCollectionItemBySlug } from '@quilltent/nextjs';

const home = await getSingleton('landing-page');
const post = await getCollectionItemBySlug('blog', 'my-first-post');
```

## Revalidation webhook

```ts
// app/api/quilltent/revalidate/route.ts
import { createRevalidateRoute } from '@quilltent/nextjs';

export const POST = createRevalidateRoute({
	secret: process.env.QUILLTENT_REVALIDATE_SECRET!,
});
```

## Draft preview

```ts
// app/api/quilltent/preview/route.ts
import { createPreviewRoute } from '@quilltent/nextjs';
export const GET = createPreviewRoute({ secret: process.env.QUILLTENT_PREVIEW_SECRET! });

// app/api/quilltent/exit-preview/route.ts
import { createExitPreviewRoute } from '@quilltent/nextjs';
export const GET = createExitPreviewRoute();
```

```tsx
// In a previewed page
import { isPreview } from '@quilltent/nextjs';
import { DraftBanner } from '@quilltent/nextjs/components';

export default async function Page() {
	const preview = await isPreview();
	return (
		<>
			{preview && <DraftBanner />}
			{/* ... */}
		</>
	);
}
```

## Components

```tsx
import { QtImage, DraftBanner } from '@quilltent/nextjs/components';
```

## License

MIT
