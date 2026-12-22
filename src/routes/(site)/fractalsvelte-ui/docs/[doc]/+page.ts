import { guideEntries, guidePage } from '#lib/guide-page.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => guideEntries('fractalsvelte-ui');

export const load: PageLoad = ({ params }) => guidePage('fractalsvelte-ui', params.doc);
