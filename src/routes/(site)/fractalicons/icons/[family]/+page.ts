import { error } from '@sveltejs/kit';
import { isValidFamily, getFamily } from '#lib/icons/catalog.js';
import type { PageLoad } from './$types';

export const prerender = false;

export const load: PageLoad = ({ params, data }) => {
	const { family } = params;
	if (!isValidFamily(family)) {
		error(404, `Unknown icon family “${family}”`);
	}
	const meta = getFamily(family)!;
	return { ...data, family: meta };
};
