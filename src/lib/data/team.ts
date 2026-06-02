export interface TeamMember {
	name: string;
	bio: string;
	role?: string;
	affiliation?: string;
	image?: string;
}

export const team: TeamMember[] = [
	{
		name: 'Ananda Marin',
		role: 'Principal Investigator',
		affiliation: 'Vice Chair of Graduate Education; Associate Professor, UCLA School of Education & Information Studies',
		image: '/about/ananda.jpg',
		bio: 'Ananda is a learning scientist focused on the socio-ecological and cultural nature of learning. She examines video-based interaction in science and arts contexts, specializing in community partnerships, Indigenous collaboration, and educational design.'
	},
	{
		name: 'Lindsay Lindberg',
		role: 'Post-Doctoral Researcher',
		affiliation: 'UCLA School of Education & Information Studies',
		image: '/about/lindsay.jpg',
		bio: 'Lindsay is a dance educator and learning scientist with a PhD from UCLA and an NYU Master\'s in Dance Education. She works on the RTLA project, teaches dance methods at Cal State Northridge, and serves as Co-President of the California Dance Education Association.'
	},
	{
		name: 'Shivani Dave',
		role: 'Doctoral Candidate',
		affiliation: 'UCLA Education Department',
		image: '/about/shivani.jpg',
		bio: 'Shivani is a former NYC special education teacher and community organizer. She uses video-based micro-ethnographic methods for classroom research, focusing on decision-making for students of color with disabilities, and supports the Teacher Education Program at UCLA.'
	},
	{
		name: 'Brenda Yvonne Lopez',
		role: 'Researcher & Educator',
		affiliation: 'California State University, Fullerton',
		bio: 'Brenda specializes in filmmaking and culturally-relevant pedagogy. Her expertise spans DEI, interdisciplinary analysis, and community building, bringing a filmmaker\'s eye to the documentation and analysis of the ensemble\'s performances.'
	},
	{
		name: 'Kaelynn Cadiz',
		bio: 'Profile coming soon.'
	},
	{
		name: 'Sara Vasquez',
		bio: 'Profile coming soon.'
	},
	{
		name: 'Ben Rydal Shapiro',
		role: 'Collaborator & Designer',
		affiliation: 'Associate Professor, Department of Learning Sciences, Georgia State University',
		image: '/about/ben.jpg',
		bio: 'Ben\'s work bridges learning sciences, information visualization, and computer science to study how people learn in relation to physical environments and to advance AI and data science education. A guitarist himself, he co-led the visualization, visual design, and web design for this site.'
	}
];
