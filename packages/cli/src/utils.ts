/** Small zero-dependency helpers for the CLI (fs, env, logging). */

import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

export const log = {
	info: (message: string): void => console.log(message),
	step: (message: string): void => console.log(`  - ${message}`),
	success: (message: string): void => console.log(`\u2713 ${message}`),
	warn: (message: string): void => console.warn(`! ${message}`),
	error: (message: string): void => console.error(`x ${message}`),
};

export function fileExists(path: string): boolean {
	return existsSync(path);
}

export async function readJson<T>(path: string): Promise<T | null> {
	try {
		const raw = await readFile(path, 'utf8');
		return JSON.parse(raw) as T;
	} catch {
		return null;
	}
}

/** Write a file only if it does not already exist. Returns true if written. */
export async function writeFileIfAbsent(path: string, contents: string): Promise<boolean> {
	if (existsSync(path)) return false;
	await mkdir(dirname(path), { recursive: true });
	await writeFile(path, contents, 'utf8');
	return true;
}

/**
 * Merge keys into a dotenv file without overwriting existing keys.
 * Missing keys are appended; the file is created if absent.
 */
export async function upsertEnv(path: string, entries: Record<string, string>): Promise<string[]> {
	let existing = '';
	if (existsSync(path)) {
		existing = await readFile(path, 'utf8');
	}

	const present = new Set(
		existing
			.split(/\r?\n/)
			.map(line => line.trim())
			.filter(line => line && !line.startsWith('#'))
			.map(line => line.slice(0, line.indexOf('='))),
	);

	const added: string[] = [];
	let block = '';
	for (const [key, value] of Object.entries(entries)) {
		if (!present.has(key)) {
			block += `${key}=${value}\n`;
			added.push(key);
		}
	}

	if (added.length === 0) return added;

	const needsHeader = existing.length > 0 && !existing.endsWith('\n');
	const prefix = existing.length === 0 ? '' : needsHeader ? '\n' : '';
	const header = '\n# QuillTent\n';
	await mkdir(dirname(path), { recursive: true });
	await writeFile(path, `${existing}${prefix}${header}${block}`, 'utf8');
	return added;
}
