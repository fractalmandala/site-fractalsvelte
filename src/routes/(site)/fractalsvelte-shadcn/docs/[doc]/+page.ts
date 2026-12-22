import { guideEntries, guidePage } from '#lib/guide-page.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => guideEntries('fractalsvelte-shadcn');

export const load: PageLoad = ({ params }) => guidePage('fractalsvelte-shadcn', params.doc);
