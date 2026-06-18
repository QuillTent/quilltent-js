/**
 * Server-renderable image component. Builds a responsive `srcset` from a
 * QuillTent image object using the shared core helper. Renders a plain `<img>`,
 * so it needs no `next.config` `remotePatterns` entry (unlike `next/image`).
 */

import type { ImgHTMLAttributes } from 'react';
import { buildImageAttributes, type BuildImageOptions, type ImageObject } from '@quilltent/core';

export interface QtImageProps extends Omit<
	ImgHTMLAttributes<HTMLImageElement>,
	'src' | 'srcSet' | 'width' | 'height' | 'alt'
> {
	/** The QuillTent image object from a content field. */
	image: ImageObject;
	/** Variant name to use as the default `src`. Defaults to the largest. */
	variant?: BuildImageOptions['variant'];
	/** Override the stored alt text. */
	alt?: string;
	/** Responsive `sizes` attribute, e.g. "(max-width: 768px) 100vw, 50vw". */
	sizes?: string;
}

export function QtImage({
	image,
	variant,
	alt,
	sizes,
	loading = 'lazy',
	decoding = 'async',
	...rest
}: QtImageProps) {
	const attrs = buildImageAttributes(image, { variant, alt });

	return (
		<img
			src={attrs.src}
			srcSet={attrs.srcSet || undefined}
			sizes={sizes}
			width={attrs.width}
			height={attrs.height}
			alt={attrs.alt}
			loading={loading}
			decoding={decoding}
			{...rest}
		/>
	);
}
