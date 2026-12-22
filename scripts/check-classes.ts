// Audits the built site: every class in the prerendered HTML must come from the
// fractalstyler registry or the site's own styles (src/lib/styles, scoped <style> blocks).
// fractalstyler's linter covers .svelte files; this also covers HTML generated
// in TypeScript, such as the rendered READMEs. Run after `pnpm build`.
import fs from 'node:fs';
import path from 'node:path';

// registry.json ships in the package but isn't in its exports map, so read it from disk.
const registry: { class: string }[] = JSON.parse(
	fs.readFileSync('node_modules/@fractaldesign/fractalstyler/registry.json', 'utf8')
);
const own = fs.readFileSync('src/lib/styles/_09_own.sass', 'utf8');

const allowed = new Set<string>();
for (const { class: selector } of registry)
	for (const m of selector.matchAll(/\.([a-zA-Z][\w-]*)/g)) allowed.add(m[1]);
for (const m of own.matchAll(/\.([a-zA-Z][\w-]*)/g)) allowed.add(m[1]);
// Markup owned by other packages: fractalpop's tokens (themed through --fp-*
// variables) and fractalicons' root class.
// mdsvex's footnotes block is markdown output too, and svelte-* are the scope hashes
// of the site components with a <style> block.
const external = /^(fp(__|-lang--|$)|fractalicon$|footnotes$|svelte-[a-z0-9]+$)/;
// The site's own stylesheet partials and the few components that keep a scoped
// <style> block define classes too; they're the site's, not hallucinated names.
for (const file of fs.readdirSync('src/lib/styles'))
	for (const m of fs
		.readFileSync(path.join('src/lib/styles', file), 'utf8')
		.matchAll(/\.([a-zA-Z][\w-]*)/g))
		allowed.add(m[1]);
for (const file of fs.readdirSync('src', { recursive: true, encoding: 'utf8' })) {
	if (!file.endsWith('.svelte') || file.startsWith('lib/vendor/')) continue;
	for (const [, css] of fs
		.readFileSync(path.join('src', file), 'utf8')
		.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g))
		for (const m of css.matchAll(/\.([a-zA-Z][\w-]*)/g)) allowed.add(m[1]);
}
// The component libraries' pages render each library's own markup: its published
// components, and its own pages and demos copied to src/lib/vendor/<package>. Their
// classes are the names that package emits or defines, read from node_modules and
// the copies; lucide icons (used by their demos) add lucide-* names. An element
// carrying a Svelte scope hash was rendered by a library too.
const LIBRARIES = ['fractalsvelte-ui', 'fractalsvelte-shadcn', 'negentropy-ui'];
const libraryOf = (page: string) => LIBRARIES.find((lib) => page.startsWith(`${lib}/`));
const scoped = /(^|\s)svelte-[a-z0-9]+(\s|$)/;
const libraryClasses = new Map<string, Set<string>>();
function collect(names: Set<string>, source: string, file: string) {
	for (const [, value] of source.matchAll(/class="([^"]*)"/g))
		for (const name of value.replace(/\{[^}]*\}/g, ' ').split(/\s+/)) if (name) names.add(name);
	for (const [, name] of source.matchAll(/class:([\w-]+)/g)) names.add(name);
	// class names built in script (clsx lists, className props): hyphenated words in strings
	for (const [, text] of source.matchAll(/['"`]([^'"`\n]*)['"`]/g))
		for (const name of text.split(/\s+/)) if (/^[a-z![@][^\s'"`]*$/.test(name)) names.add(name);
	const css = file.endsWith('.css')
		? source
		: [...source.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join('\n');
	for (const [, name] of css.matchAll(/\.((?:\\.|[a-zA-Z0-9_-])+)/g))
		names.add(name.replace(/\\/g, ''));
}
for (const lib of LIBRARIES) {
	const names = new Set<string>();
	for (const root of [`node_modules/@fractaldesign/${lib}/dist`, `src/lib/vendor/${lib}`]) {
		if (!fs.existsSync(root)) continue;
		for (const file of fs.readdirSync(root, { recursive: true, encoding: 'utf8' }))
			if (/\.(svelte|css|js|ts|md)$/.test(file))
				collect(names, fs.readFileSync(path.join(root, file), 'utf8'), file);
	}
	libraryClasses.set(lib, names);
}
const lucide = /^lucide(-[\w-]+)?$/;

const pagesDir = '.svelte-kit/output/prerendered/pages';
const pages = fs
	.readdirSync(pagesDir, { recursive: true, encoding: 'utf8' })
	.filter((f) => f.endsWith('.html'));
if (!pages.length) throw new Error('No prerendered pages — run pnpm build first');

const unknown = new Map<string, Set<string>>();
for (const page of pages) {
	const html = fs.readFileSync(path.join(pagesDir, page), 'utf8');
	for (const [, raw] of html.matchAll(/<[a-zA-Z][^<>]*?\sclass="([^"]*)"/g)) {
		const value = raw
			.replace(/&amp;/g, '&')
			.replace(/&lt;/g, '<')
			.replace(/&gt;/g, '>')
			.replace(/&quot;/g, '"')
			.replace(/&#39;|&#x27;/g, "'");
		const lib = libraryOf(page);
		if (lib && scoped.test(value)) continue;
		for (const name of value.split(/\s+/).filter(Boolean))
			if (
				!allowed.has(name) &&
				!external.test(name) &&
				!(lib && (libraryClasses.get(lib)!.has(name) || lucide.test(name)))
			)
				unknown.set(name, (unknown.get(name) ?? new Set()).add(page));
	}
}

if (unknown.size) {
	for (const [name, where] of unknown)
		console.error(`unknown class .${name} in ${[...where].join(', ')}`);
	process.exit(1);
}
console.log(
	`✔ ${pages.length} pages: every class resolves to fractalstyler, the site's styles, or (on a library's pages) that library`
);
