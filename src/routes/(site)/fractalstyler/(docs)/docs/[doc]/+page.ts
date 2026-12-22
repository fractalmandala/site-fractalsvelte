import { guideEntries, guidePage } from '#lib/guide-page.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => guideEntries('fractalstyler');

export const load: PageLoad = ({ params }) => guidePage('fractalstyler', params.doc);
