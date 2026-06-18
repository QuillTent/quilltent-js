# @quilltent/astro

Astro integration for [QuillTent](https://quilltent.com). Built on `@quilltent/core`.

> Early development (v0.x). Requires Astro 5+.

## Install

```bash
npm install @quilltent/astro @quilltent/core
```

## Setup

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import quilltent from '@quilltent/astro';

export default defineConfig({
	integrations: [quilltent()],
});
```

This injects `/api/quilltent/preview` and `/api/quilltent/exit-preview`. Set:

```bash
QUILLTENT_PROJECT_ID="..."
QUILLTENT_CONTENT_KEY="..."
QUILLTENT_PREVIEW_SECRET="..."
```

## Fetching content

Use `@quilltent/core` directly in your `.astro` pages:

```astro
---
import { getSingleton } from "@quilltent/core";
import { isPreview } from "@quilltent/astro";
import DraftBanner from "@quilltent/astro/DraftBanner.astro";

const home = await getSingleton("landing-page");
const preview = isPreview(Astro.cookies);
---

{preview && <DraftBanner />}
```

## Components

```astro
import QtImage from "@quilltent/astro/QtImage.astro";
import DraftBanner from "@quilltent/astro/DraftBanner.astro";
```

## License

MIT
