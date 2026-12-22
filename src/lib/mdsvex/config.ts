import type { MdsvexOptions } from 'mdsvex';
import { headingsPlugin } from './headings.js';
import { highlighter } from './highlighter.js';

/** mdsvex 1.x options shared by the Vite config. */
export const mdsvexOptions: MdsvexOptions = {
	extensions: ['.md'],
	templates: {
		default: new URL('./DocLayout.svelte', import.meta.url)
	},
	heading_ids: true,
	smart_punctuation: { quotes: true, ellipses: true, dashes: true },
	highlight: highlighter,
	parse_plugins: [headingsPlugin]
};
