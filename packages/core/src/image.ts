/**
 * Pure image helpers. Framework packages build `<img>`/`<QtImage>` components
 * on top of these so the srcset logic lives in exactly one place.
 */

import type { ImageObject } from './types.js';

export interface ImageAttributes {
	src: string;
	srcSet: string;
	width: number;
	height: number;
	alt: string;
}

export interface BuildImageOptions {
	/** Variant name to use as the default `src`. Defaults to the largest. */
	variant?: string;
	/** Override the stored alt text. */
	alt?: string;
}

/**
 * Build `src`, `srcSet`, and intrinsic dimensions for a QuillTent image object.
 * Returns an empty `src`/`srcSet` if the object has no variants.
 */
export function buildImageAttributes(
	image: ImageObject,
	options: BuildImageOptions = {},
): ImageAttributes {
	const alt = options.alt ?? image.alt ?? '';
	const variants = [...image.variants].sort((a, b) => a.width - b.width);

	if (variants.length === 0) {
		return { src: '', srcSet: '', width: image.width, height: image.height, alt };
	}

	const largest = variants[variants.length - 1]!;
	const chosen =
		(options.variant ? variants.find(variant => variant.name === options.variant) : undefined) ??
		largest;

	const srcSet = variants.map(variant => `${variant.url} ${variant.width}w`).join(', ');

	return {
		src: chosen.url,
		srcSet,
		width: chosen.width,
		height: chosen.height,
		alt,
	};
}
