import { musicians } from '$lib/data/musicians';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const musician = musicians.find((m) => m.slug === params.slug);

	if (!musician) {
		throw error(404, 'Musician not found');
	}

	return { musician };
};
