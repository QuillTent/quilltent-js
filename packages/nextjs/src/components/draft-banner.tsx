'use client';

/**
 * Floating banner shown while viewing draft/preview content, with a link to
 * exit preview. Uses inline styles to avoid any CSS setup in the host app.
 */

import { useState, type CSSProperties } from 'react';

export interface DraftBannerProps {
	/** Path to the exit-preview route. Defaults to "/api/quilltent/exit-preview". */
	exitPreviewPath?: string;
	/** Banner text. */
	label?: string;
}

const containerStyle: CSSProperties = {
	position: 'fixed',
	insetInline: 0,
	bottom: 0,
	zIndex: 2147483647,
	display: 'flex',
	alignItems: 'center',
	justifyContent: 'center',
	gap: '12px',
	padding: '10px 16px',
	fontSize: '14px',
	fontFamily: 'system-ui, sans-serif',
	color: '#fff',
	background: '#111827',
	boxShadow: '0 -1px 0 rgba(255,255,255,0.08)',
};

const linkStyle: CSSProperties = {
	color: '#fff',
	fontWeight: 600,
	textDecoration: 'underline',
	cursor: 'pointer',
};

export function DraftBanner({
	exitPreviewPath = '/api/quilltent/exit-preview',
	label = 'Draft View — seeing unpublished changes',
}: DraftBannerProps) {
	const [leaving, setLeaving] = useState(false);

	return (
		<div role='status' aria-live='polite' style={containerStyle}>
			<span>{label}</span>
			<a href={exitPreviewPath} onClick={() => setLeaving(true)} style={linkStyle}>
				{leaving ? 'Switching…' : 'Switch to Live'}
			</a>
		</div>
	);
}
