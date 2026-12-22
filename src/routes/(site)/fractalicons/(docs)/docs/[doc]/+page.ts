import { guideEntries, guidePage } from '#lib/guide-page.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => guideEntries('fractalicons');

export const load: PageLoad = ({ params }) => guidePage('fractalicons', params.doc);
