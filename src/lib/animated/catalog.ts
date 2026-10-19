export type Family = {
	id: string;
	label: string;
	count: number;
	variants: string[];
	importPath: string;
	description: string;
};

export const FAMILIES: Family[] = [
	{
		id: 'phosphor',
		label: 'Phosphor',
		count: 1512,
		variants: ['regular', 'light', 'fill'],
		importPath: '@fractaldesign/icons-animated/phosphor',
		description: 'Phosphor icons — 1512 icons in regular, light and fill weights.'
	},
	{
		id: 'remix',
		label: 'Remix',
		count: 1437,
		variants: ['line', 'fill'],
		importPath: '@fractaldesign/icons-animated/remix',
		description: 'Remix Icon — 1437 icons in line and fill variants.'
	},
	{
		id: 'flowbite',
		label: 'Flowbite',
		count: 444,
		variants: ['outline', 'solid'],
		importPath: '@fractaldesign/icons-animated/flowbite',
		description: 'Flowbite — 444 icons in outline and solid.'
	},
	{
		id: 'hero',
		label: 'Heroicons',
		count: 324,
		variants: ['outline', 'solid'],
		importPath: '@fractaldesign/icons-animated/hero',
		description: 'Heroicons — 324 icons in outline and solid.'
	},
	{
		id: 'ion',
		label: 'Ionicons',
		count: 515,
		variants: ['outline', 'filled'],
		importPath: '@fractaldesign/icons-animated/ion',
		description: 'Ionicons — 515 icons in outline and filled.'
	}
];

export const FAMILY_IDS = FAMILIES.map((f) => f.id);

export function getFamily(id: string): Family | undefined {
	return FAMILIES.find((f) => f.id === id);
}
