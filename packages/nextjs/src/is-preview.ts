/** Server-side preview state helpers for the Next.js App Router. */

import { cookies, draftMode } from 'next/headers';
import { QT_PREVIEW_COOKIE } from '@quilltent/core';

/** Whether the current request is in Draft Mode (preview). */
export async function isPreview(): Promise<boolean> {
	const draft = await draftMode();
	return draft.isEnabled;
}

/** The node id being previewed, or `null` when not in preview. */
export async function getPreviewNode(): Promise<string | null> {
	const cookieStore = await cookies();
	return cookieStore.get(QT_PREVIEW_COOKIE)?.value ?? null;
}
