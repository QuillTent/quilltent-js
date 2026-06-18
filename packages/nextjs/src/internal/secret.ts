/** Constant-time-ish string comparison to avoid trivial timing attacks. */
export function safeEqual(a: string, b: string): boolean {
	if (a.length !== b.length) return false;
	let mismatch = 0;
	for (let i = 0; i < a.length; i++) {
		mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
	}
	return mismatch === 0;
}

/** A preview/revalidate target path is only accepted if it's a local path. */
export function isSafeLocalPath(value: string | null): value is string {
	return typeof value === 'string' && value.startsWith('/') && !value.startsWith('//');
}
