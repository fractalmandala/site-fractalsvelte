import type { Snippet } from 'svelte';

/** What a page wants shown in the layout's right-hand sidebar. Null when it wants nothing there. */
export const rail = $state<{ content: Snippet | null }>({ content: null });
