import type { ColorTint } from '$lib/utils/colors';

export interface AnalysisMethod {
	slug: string;
	title: string;
	shortDescription: string;
	color: ColorTint;
	image: string;
}

export const analysisMethods: AnalysisMethod[] = [
	{
		slug: 'spatial',
		title: 'Spatial',
		shortDescription: 'Mapping musician movements across space and time using the Interaction Geography Slicer.',
		color: 'indigo',
		image: 'https://img.youtube.com/vi/n4FmIn93qBg/maxresdefault.jpg'
	},
	{
		slug: 'light-trails',
		title: 'Light Trails',
		shortDescription: 'Long-exposure photography as responsive co-creation in documenting music.',
		color: 'brass',
		image: '/analysis-light-trails/zahra.jpg'
	},
	{
		slug: 'pointillism',
		title: 'Pointillism',
		shortDescription: 'Deconstructing and reconstructing performance images to reveal emotional qualities.',
		color: 'rust',
		image: 'https://img.youtube.com/vi/jml-DH2araI/maxresdefault.jpg'
	},
	{
		slug: 'zines',
		title: 'Zines',
		shortDescription: 'Mini-zines as arts-based analytical tools for processing co-design meeting data.',
		color: 'sage',
		image: '/analysis-zines/collaboration.jpg'
	},
	{
		slug: 'data-poems',
		title: 'Data Poems',
		shortDescription: 'Blackout poetry methodology revealing underlying poems from co-design transcripts.',
		color: 'mist',
		image: '/analysis-data-poems/small-poem.png'
	},
	{
		slug: 'collage',
		title: 'Collage',
		shortDescription: 'Arts-based educational research exploring identity through improvisational music-making.',
		color: 'brass-light',
		image: '/analysis-collage/collage-1.jpg'
	}
];
