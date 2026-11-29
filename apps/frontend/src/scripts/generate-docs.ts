import 'dotenv/config';
import * as OpenAPI from 'fumadocs-openapi';
import { rimraf } from 'rimraf';
import { openapi } from '@/lib/openapi';
import fs from 'fs';

const out = './content/docs/api';

async function generate() {
	try {
		// clean generated files
		await rimraf(out, {
			filter(v) {
				return !v.endsWith('meta.json');
			},
		});

		await OpenAPI.generateFiles({
			input: openapi,
			output: out,
			includeDescription: true,
		});

		// copy api index file to the docs folder
		fs.copyFileSync('./content/api-index.mdx', `${out}/index.mdx`);
	} catch (error) {
		console.warn('API docs were not regenerated.', error);
	}
}

void generate();
