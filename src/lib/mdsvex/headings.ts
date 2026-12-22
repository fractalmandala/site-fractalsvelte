// mdsvex 1.x parse plugin: drops the h1 (pages carry their own title) and
// exposes the h2/h3 outline (using mdsvex's built-in GitHub-style heading_ids)
// under `plugin_data.headings.toc` for the "On this page" rail.
import type { ParsePlugin } from 'mdsvex';

export type TocEntry = { depth: number; id: string; text: string };

declare module 'mdsvex' {
	interface PluginData {
		headings?: {
			toc?: TocEntry[];
		};
	}
}

export const headingsPlugin: ParsePlugin = {
	name: 'headings',
	heading: {
		parse(node, ctx) {
			return () => {
				if (node.depth === 1) {
					node.remove();
					return;
				}
				if (node.depth && node.depth <= 3) {
					const id = String(node.attrs.id ?? '');
					const text = ctx.text(node).trim();
					ctx.add('toc', { depth: node.depth, id, text });
				}
			};
		}
	}
};
