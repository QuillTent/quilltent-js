#!/usr/bin/env node

import { runInit } from './commands/init.js';
import { runPull } from './commands/pull.js';

const VERSION = '0.0.1';

function printHelp(): void {
	console.log(`QuillTent CLI v${VERSION}

Usage:
  npx quilltent <command>

Commands:
  init        Scaffold env vars and framework integration files
  pull        Generate TypeScript types from your schema (coming soon)
  help        Show this help

Options:
  -v, --version   Print the CLI version
  -h, --help      Show this help

Docs: https://quilltent.com`);
}

async function main(): Promise<void> {
	const [command, ...args] = process.argv.slice(2);

	switch (command) {
		case 'init':
			await runInit(args);
			break;
		case 'pull':
			await runPull(args);
			break;
		case '-v':
		case '--version':
			console.log(VERSION);
			break;
		case undefined:
		case 'help':
		case '-h':
		case '--help':
			printHelp();
			break;
		default:
			console.error(`Unknown command: ${command}\n`);
			printHelp();
			process.exitCode = 1;
	}
}

main().catch((error: unknown) => {
	console.error(error instanceof Error ? error.message : String(error));
	process.exitCode = 1;
});
