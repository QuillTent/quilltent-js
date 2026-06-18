/**
 * `quilltent init` — scaffold environment variables and framework integration
 * files in the current project. Safe to re-run: never overwrites existing files
 * or env keys.
 */

import { join } from 'node:path';
import { fileExists, log, readJson, upsertEnv, writeFileIfAbsent } from '../utils.js';

type Framework = 'nextjs' | 'astro' | 'unknown';

interface PackageJson {
	dependencies?: Record<string, string>;
	devDependencies?: Record<string, string>;
}

const ENV_ENTRIES: Record<string, string> = {
	QUILLTENT_PROJECT_ID: '',
	QUILLTENT_CONTENT_KEY: '',
	QUILLTENT_API_URL: 'https://api.quilltent.com/v1',
	QUILLTENT_SITE_URL: '',
	QUILLTENT_PREVIEW_SECRET: '',
	QUILLTENT_REVALIDATE_SECRET: '',
};

async function detectFramework(cwd: string): Promise<Framework> {
	const pkg = await readJson<PackageJson>(join(cwd, 'package.json'));
	const deps = {
		...pkg?.dependencies,
		...pkg?.devDependencies,
	};
	if (deps.next) return 'nextjs';
	if (deps.astro) return 'astro';
	return 'unknown';
}

function nextAppDir(cwd: string): string {
	return fileExists(join(cwd, 'src', 'app')) ? join(cwd, 'src', 'app') : join(cwd, 'app');
}

const NEXT_REVALIDATE = `import { createRevalidateRoute } from "@quilltent/nextjs";

export const POST = createRevalidateRoute({
  secret: process.env.QUILLTENT_REVALIDATE_SECRET!,
});
`;

const NEXT_PREVIEW = `import { createPreviewRoute } from "@quilltent/nextjs";

export const GET = createPreviewRoute({
  secret: process.env.QUILLTENT_PREVIEW_SECRET!,
});
`;

const NEXT_EXIT_PREVIEW = `import { createExitPreviewRoute } from "@quilltent/nextjs";

export const GET = createExitPreviewRoute();
`;

async function scaffoldNext(cwd: string): Promise<void> {
	const base = join(nextAppDir(cwd), 'api', 'quilltent');
	const files: Array<[string, string]> = [
		[join(base, 'revalidate', 'route.ts'), NEXT_REVALIDATE],
		[join(base, 'preview', 'route.ts'), NEXT_PREVIEW],
		[join(base, 'exit-preview', 'route.ts'), NEXT_EXIT_PREVIEW],
	];
	for (const [path, contents] of files) {
		const written = await writeFileIfAbsent(path, contents);
		log.step(`${written ? 'created' : 'skipped (exists)'} ${path.replace(cwd, '.')}`);
	}
	log.info("\nInstall the packages if you haven't:");
	log.info('  npm install @quilltent/nextjs @quilltent/core');
}

function printAstroInstructions(): void {
	log.info('\nAdd the integration to your astro.config:');
	log.info(
		[
			'  import quilltent from "@quilltent/astro";',
			'  export default defineConfig({ integrations: [quilltent()] });',
		].join('\n'),
	);
	log.info('\nThe preview routes are injected automatically. Install:');
	log.info('  npm install @quilltent/astro @quilltent/core');
}

function printUnknownInstructions(): void {
	log.info('\nNo Next.js or Astro detected. Use the framework-agnostic core package:');
	log.info('  npm install @quilltent/core');
	log.info('  import { getSingleton } from "@quilltent/core";');
}

export async function runInit(_args: string[]): Promise<void> {
	const cwd = process.cwd();
	log.info('QuillTent init\n');

	const framework = await detectFramework(cwd);
	log.step(`detected framework: ${framework}`);

	const envPath = join(cwd, '.env.local');
	const added = await upsertEnv(envPath, ENV_ENTRIES);
	if (added.length > 0) {
		log.step(`added ${added.length} env var(s) to .env.local`);
	} else {
		log.step('env vars already present in .env.local');
	}

	if (framework === 'nextjs') {
		await scaffoldNext(cwd);
	} else if (framework === 'astro') {
		printAstroInstructions();
	} else {
		printUnknownInstructions();
	}

	log.info('');
	log.success('Done. Fill in the values in .env.local from your QuillTent dashboard.');
}
