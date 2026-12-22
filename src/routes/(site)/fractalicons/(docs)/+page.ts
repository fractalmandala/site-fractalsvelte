import { packageOverview } from '#lib/package-overview.js';

export const load = () =>
	packageOverview(
		'fractalicons',
		['icons', 'icons-animated'],
		[
			{ href: '/fractalicons/icons', label: 'Browse icons' },
			{ href: '/fractalicons/animated', label: 'Browse animated icons' }
		]
	);
