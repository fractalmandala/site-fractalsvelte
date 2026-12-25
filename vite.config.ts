import { sveltekitOG } from '@ethercorps/sveltekit-og/plugin';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import { defineConfig } from 'vite';
import { mdsvexOptions } from './src/lib/mdsvex/config.js';

export default defineConfig({
	// @fractaldesign/pop-svelte ships raw .svelte source in its `dist/` and its
	// index.js re-exports them. Vite must bundle those in SSR (otherwise Node's
	// loader hits ERR_UNKNOWN_FILE_EXTENSION on the .svelte re-export).
	ssr: {
		noExternal: ['@fractaldesign/pop-svelte']
	},
	plugins: [
		// Package docs are markdown, compiled by mdsvex 1.x (highlighted by fractalpop).
		mdsvex(mdsvexOptions),
		sveltekit({
			preprocess: [vitePreprocess()],
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ runtime: 'nodejs22.x' }),
			prerender: {
				handleHttpError: ({ path, message }) => {
					// fractalsvelte-ui's avatar and image demos load an image that doesn't exist, to show their fallback.
					if (path === '/missing-avatar.png' || path === '/missing-photo.png') return;
					throw new Error(message);
				},
				handleMissingId: ({ path, message }) => {
					// The packages' own demos use placeholder links (href="##", "#fractaldesign").
					if (/^\/(fractalsvelte-shadcn\/demo|fractalsvelte-ui|negentropy-ui)\//.test(path)) return;
					throw new Error(message);
				}
			}
		}),
		// share images and icons are rendered at build time by sveltekit-og (satori + resvg)
		sveltekitOG()
	]
});
