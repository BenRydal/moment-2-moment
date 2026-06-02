<svelte:head>
	<title>Spatial Analysis — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import YouTubeEmbed from '$lib/components/ui/YouTubeEmbed.svelte';
	import { analysisMethods } from '$lib/data/analysis';
	import { tintDot } from '$lib/utils/colors';
	import { inview } from '$lib/utils/inview';

	const method = analysisMethods.find((m) => m.slug === 'spatial')!;

	const chapters = [
		{
			title: 'Three Musicians, In Space',
			youtubeId: 'n4FmIn93qBg',
			videoTitle: 'IGS 2D mapping — three musicians',
			body: "The first visualization maps three musicians' movements during a one-minute segment of a live performance. Each musician's path is rendered across a still image of the performance space, allowing viewers to trace how they navigate the shared environment. The 2D view highlights the spatial relationships and positioning that shape the ensemble's real-time coordination — revealing how proximity, distance, and orientation play a role in collaborative improvisation."
		},
		{
			title: 'Three Musicians, In Space-Time',
			youtubeId: 'JlF3DCNJ_lo',
			videoTitle: 'IGS 3D mapping — three musicians',
			body: "Building on the first view, this visualization introduces a three-dimensional space-time representation of the same one-minute segment. Each musician's movement is mapped not only across the x- and y-dimensions of the performance space, but also as it unfolds upwards in a space-time cube where the z-axis is time and the x/y dimensions correspond to the image. As the paths rise through the cube, patterns of interaction become more visible — temporal arcs, convergences, and moments of synchronicity that a flat 2D view cannot show."
		},
		{
			title: 'The Whole Ensemble, In Space',
			youtubeId: 'UbdHj4wWOVA',
			videoTitle: 'IGS full band 2D',
			body: "The third visualization expands the frame to the entire band across a twenty-two-second segment, with each musician's path mapped over the same still image of the performance space. With five players now in view, the denser network of paths surfaces a collective choreography — patterns of approach, dispersal, and shared positioning that emerge when the whole ensemble is improvising at once."
		},
		{
			title: 'The Whole Ensemble, In Space-Time',
			youtubeId: 'oep-FwZi8CU',
			videoTitle: 'IGS full band 3D',
			body: 'Building on the third visualization, the same twenty-two seconds is lifted into three dimensions. As time rises along the vertical axis, the five paths braid into a single form — making convergences, divergences, and moments of synchronicity visible as features of the shape itself. The ensemble is seen here not just as movement through space, but as movement through space-time.'
		}
	];
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-5xl">
		<Breadcrumb parent="Analysis" parentHref="/analysis" current="Spatial" />

		<div use:inview class="reveal">
			<div class="mb-6 h-1 w-12 rounded {tintDot[method.color]}"></div>
			<SectionHeading>Spatial Analysis</SectionHeading>
		</div>

		<div use:inview class="prose reveal mb-24 font-sans text-base leading-relaxed text-ink/70 md:text-lg">
			<p>
				Using a custom visualization system called the Interaction Geography Slicer (IGS),
				we map musician movements across space and time, synchronized with audio to reveal
				the choreography of improvisation.
			</p>
			<p>
				The four visualizations that follow build outward in pairs: first a single minute
				with three musicians, then a twenty-two-second segment with the full ensemble. Each
				pair begins in two dimensions, then unfolds the same moment as a three-dimensional
				space-time form — a way of seeing the music as both location and duration.
			</p>
		</div>

		<div class="flex flex-col gap-32">
			{#each chapters as chapter}
				<article use:inview class="reveal">
					<div class="mb-8 max-w-3xl">
						<h3 class="mb-4 font-serif text-3xl text-ink md:text-4xl">{chapter.title}</h3>
						<p class="font-sans text-base leading-relaxed text-ink/65 md:text-lg">
							{chapter.body}
						</p>
					</div>
					<YouTubeEmbed id={chapter.youtubeId} title={chapter.videoTitle} />
				</article>
			{/each}
		</div>
	</div>
</section>
