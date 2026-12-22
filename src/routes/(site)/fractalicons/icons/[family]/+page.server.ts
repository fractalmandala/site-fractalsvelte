import { seoFor } from '#lib/server/page-seo.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
	seo: seoFor(`/fractalicons/icons/${params.family}`, [
		{ name: 'fractalicons', path: '/fractalicons' }
	])
});
