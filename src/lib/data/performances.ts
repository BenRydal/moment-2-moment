export interface Performance {
	title: string;
	date: string;
	venue: string;
	location: string;
	description: string;
	youtubeId?: string;
}

export const performances: Performance[] = [
	{
		title: 'Performance 1',
		date: 'September 2022',
		venue: 'Constellation Chicago',
		location: 'Chicago, IL',
		description: 'The first concert of the series, marking the initial gathering of the ensemble. This performance established the foundation for the collaborative improvisation practice that would evolve over the following years.',
		youtubeId: 'r1fPW2fxymA'
	},
	{
		title: 'Performance 2',
		date: '2023',
		venue: 'Constellation Chicago',
		location: 'Chicago, IL',
		description: 'The second documented gathering of the ensemble, continuing the evolving practices of improvisation, collaboration, and collective expression.'
	},
	{
		title: 'Performance 3',
		date: 'Summer 2025',
		venue: 'Constellation Chicago',
		location: 'Chicago, IL',
		description: 'An improvisational, interactive performance representing the third documented ensemble gathering, showcasing the deepened collaborative relationships built across three years of work together.',
		youtubeId: 'CCJlZIVpiG8'
	}
];
