export type Family = {
	id: string;
	label: string;
	prefix: string;
	/** Icons in the family — each is exported twice, under the prefix and the full-name alias. */
	count: number;
};

export const families: Family[] = [
	{ id: 'anticons', label: 'Anticons', prefix: 'an', count: 150 },
	{ id: 'boxregular', label: 'Box Regular', prefix: 'bx', count: 814 },
	{ id: 'boxsolid', label: 'Box Solid', prefix: 'bxs', count: 665 },
	{ id: 'circum', label: 'Circum', prefix: 'ci', count: 288 },
	{ id: 'coreui', label: 'CoreUI', prefix: 'cu', count: 562 },
	{ id: 'cssgg', label: 'CssGG', prefix: 'gg', count: 704 },
	{ id: 'famicons', label: 'Famicons', prefix: 'fa', count: 1342 },
	{ id: 'feathericons', label: 'Feather', prefix: 'fe', count: 287 },
	{ id: 'flowbite', label: 'Flowbite', prefix: 'fb', count: 411 },
	{ id: 'flowbitesolid', label: 'Flowbite Solid', prefix: 'fbs', count: 340 },
	{ id: 'fontawesome', label: 'FontAwesome', prefix: 'far', count: 273 },
	{ id: 'fontawesomesolid', label: 'FontAwesome Solid', prefix: 'fas', count: 2001 },
	{ id: 'heroicons', label: 'Heroicons', prefix: 'he', count: 324 },
	{ id: 'heroiconsfill', label: 'Heroicons Fill', prefix: 'hef', count: 324 },
	{ id: 'iconoir', label: 'Iconoir', prefix: 'ic', count: 1383 },
	{ id: 'iconoirfill', label: 'Iconoir Fill', prefix: 'icf', count: 288 },
	{ id: 'ionicons', label: 'Ionicons', prefix: 'io', count: 421 },
	{ id: 'ioniconsfill', label: 'Ionicons Fill', prefix: 'iof', count: 515 },
	{ id: 'keylineduo', label: 'Keyline Duo', prefix: 'kld', count: 1000 },
	{ id: 'keylinefill', label: 'Keyline Fill', prefix: 'klf', count: 1000 },
	{ id: 'keylinesharp', label: 'Keyline Sharp', prefix: 'kls', count: 1000 },
	{ id: 'keylinestroke', label: 'Keyline Stroke', prefix: 'kl', count: 1000 },
	{ id: 'lucide', label: 'Lucide', prefix: 'lu', count: 1744 },
	{ id: 'materialanim', label: 'Material Anim', prefix: 'maa', count: 1222 },
	{ id: 'octicons', label: 'Octicons', prefix: 'oc', count: 604 },
	{ id: 'phosphor', label: 'Phosphor', prefix: 'ph', count: 1512 },
	{ id: 'phosphorfill', label: 'Phosphor Fill', prefix: 'phf', count: 1512 },
	{ id: 'phosphorlight', label: 'Phosphor Light', prefix: 'phl', count: 1512 },
	{ id: 'remix', label: 'Remix', prefix: 're', count: 1437 },
	{ id: 'remixfill', label: 'Remix Fill', prefix: 'ref', count: 1299 },
	{ id: 'simple', label: 'Simple', prefix: 'si', count: 3093 },
	{ id: 'simpleline', label: 'Simple Line', prefix: 'sl', count: 189 },
	{ id: 'tabler', label: 'Tabler', prefix: 'tb', count: 5130 },
	{ id: 'tablerfill', label: 'Tabler Fill', prefix: 'tbf', count: 1054 }
];

export const familyIds = new Set(families.map((f) => f.id));

export function getFamily(id: string): Family | undefined {
	return families.find((f) => f.id === id);
}

export function isValidFamily(id: string): boolean {
	return familyIds.has(id);
}

export function toExportName(prefix: string, name: string): string {
	const pascal = name
		.split(/[-_]/)
		.map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ''))
		.join('');
	return prefix + pascal;
}
