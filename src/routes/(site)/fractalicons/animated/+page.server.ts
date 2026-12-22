import { seoFor } from '#lib/server/page-seo.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = () => ({
	seo: seoFor('/fractalicons/animated', [{ name: 'fractalicons', path: '/fractalicons' }])
});
