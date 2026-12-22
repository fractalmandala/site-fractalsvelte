import type { PluginData } from 'mdsvex';
import type { Component } from 'svelte';
import type { TocEntry } from './mdsvex/headings.js';

export type { TocEntry };
export type DocMeta = { title: string; description?: string; source: string; toc: TocEntry[] };
type RawDocMeta = Omit<DocMeta, 'toc'> & { toc?: TocEntry[] };
type DocModule = { default: Component; metadata: RawDocMeta; plugin_data?: PluginData };

// mdsvex pages written by scripts/sync-docs.mjs (READMEs) and scripts/copy-docs.mjs (guides)
const readmes = import.meta.glob<DocModule>('/src/content/readme/*.md');
const guides = import.meta.glob<DocModule>('/src/content/docs/*/*.md');
const componentDocs = import.meta.glob<DocModule>('/src/content/components/*/*.md');

async function load(modules: Record<string, () => Promise<DocModule>>, key: string) {
	const loader = modules[key];
	if (!loader) return undefined;
	const mod = await loader();
	const toc = mod.plugin_data?.headings?.toc ?? mod.metadata.toc ?? [];
	return { component: mod.default, meta: { ...mod.metadata, toc } };
}

export const loadReadme = (name: string) => load(readmes, `/src/content/readme/${name}.md`);
export const loadGuide = (project: string, slug: string) =>
	load(guides, `/src/content/docs/${project}/${slug}.md`);
export const loadComponentDoc = (project: string, slug: string) =>
	load(componentDocs, `/src/content/components/${project}/${slug}.md`);
