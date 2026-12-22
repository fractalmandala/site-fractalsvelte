// The icons-animated guides live as markdown in docs/fractalicons/icons-animated/.
// mdsvex 1.x compiles them, and headingsPlugin gives each page its outline. The layout
// (left rail) and the dynamic page both read this one module, so the list cannot drift.
import type { PluginData } from 'mdsvex';
import type { Component } from 'svelte';
import type { TocEntry } from '#lib/content.js';

type DocMeta = {
	title: string;
	id?: number;
	group?: string;
	description?: string;
	toc?: TocEntry[];
};
type DocModule = { default: Component; metadata: DocMeta; plugin_data?: PluginData };

const modules = import.meta.glob<DocModule>(
	['/docs/fractalicons/icons-animated/*.md', '!/docs/fractalicons/icons-animated/README.md'],
	{ eager: true }
);
const rawModules = import.meta.glob<string>(
	['/docs/fractalicons/icons-animated/*.md', '!/docs/fractalicons/icons-animated/README.md'],
	{ query: '?raw', import: 'default', eager: true }
);

export type AnimatedDoc = {
	slug: string;
	title: string;
	description: string;
	id: number;
	group: string;
	component: Component;
	toc: TocEntry[];
};

const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

export const animatedDocs: AnimatedDoc[] = Object.entries(modules)
	.map(([file, mod]) => ({
		slug: file.replace(/^.*\//, '').replace(/\.md$/, ''),
		title: clean(mod.metadata.title),
		description: mod.metadata.description ? clean(mod.metadata.description) : '',
		id: mod.metadata.id ?? 0,
		group: mod.metadata.group ?? 'other',
		component: mod.default,
		toc: mod.plugin_data?.headings?.toc ?? mod.metadata.toc ?? []
	}))
	.sort((a, b) => a.id - b.id || a.slug.localeCompare(b.slug));

export const findAnimatedDoc = (slug: string) => animatedDocs.find((d) => d.slug === slug);

/** The docs grouped in reading order: a group appears where its first page does. */
export const animatedDocGroups = animatedDocs.reduce<
	{ name: string; label: string; docs: AnimatedDoc[] }[]
>((groups, doc) => {
	let group = groups.find((g) => g.name === doc.group);
	if (!group) {
		group = {
			name: doc.group,
			label: doc.group.charAt(0).toUpperCase() + doc.group.slice(1),
			docs: []
		};
		groups.push(group);
	}
	group.docs.push(doc);
	return groups;
}, []);

/** The markdown source of one doc, as written in the repository. */
export const findRawMarkdown = (slug: string): string | undefined => {
	const file = Object.keys(rawModules).find((f) => f.endsWith(`/${slug}.md`));
	return file ? rawModules[file] : undefined;
};
