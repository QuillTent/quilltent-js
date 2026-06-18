import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: ['src/index.ts', 'src/preview.ts', 'src/routes/preview.ts', 'src/routes/exit-preview.ts'],
	// Astro is an ESM-only ecosystem; no CJS output needed.
	format: ['esm'],
	dts: true,
	clean: true,
	target: 'node20',
	platform: 'node',
	fixedExtension: false,
	// astro (peer) and @quilltent/core (dependency) are auto-externalized.
});
