import { error } from '@sveltejs/kit';
import { FAMILY_IDS } from '#lib/animated/catalog.js';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const { family } = params;
	if (!FAMILY_IDS.includes(family)) {
		throw error(404, `Unknown family "${family}"`);
	}
	return { family };
};
