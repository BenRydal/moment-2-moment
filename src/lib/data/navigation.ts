export interface NavItem {
	label: string;
	href: string;
	children?: NavItem[];
}

export const navItems: NavItem[] = [
	{ label: 'Musicians', href: '/musicians' },
	{ label: 'Performances', href: '/performances' },
	{
		label: 'Analysis',
		href: '/analysis',
		children: [
			{ label: 'Spatial', href: '/analysis/spatial' },
			{ label: 'Light Trails', href: '/analysis/light-trails' },
			{ label: 'Pointillism', href: '/analysis/pointillism' },
			{ label: 'Zines', href: '/analysis/zines' },
			{ label: 'Data Poems', href: '/analysis/data-poems' },
			{ label: 'Collage', href: '/analysis/collage' }
		]
	},
	{ label: 'About', href: '/about' }
];
