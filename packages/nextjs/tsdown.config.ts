import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: ['src/index.ts', 'src/components/index.ts', 'src/components/draft-banner.tsx'],
	format: ['esm', 'cjs'],
	dts: true,
	clean: true,
	target: 'node20',
	platform: 'node',
	// Emit .js/.cjs + .d.ts/.d.cts to match the package.json exports map.
	fixedExtension: false,
	// react, react-dom, next, and @quilltent/core are auto-externalized from
	// peerDependencies/dependencies.
});
