/** `quilltent pull` — schema-to-types codegen. Deferred until after the MVP. */

import { log } from '../utils.js';

export async function runPull(_args: string[]): Promise<void> {
	log.info('`quilltent pull` is coming soon (post-MVP).');
	log.info('It will pull your project schema from QuillTent and generate typed');
	log.info('definitions that augment @quilltent/core via TypeScript module augmentation.');
}
