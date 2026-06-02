<svelte:head>
	<title>Pointillism — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import YouTubeEmbed from '$lib/components/ui/YouTubeEmbed.svelte';
	import { analysisMethods } from '$lib/data/analysis';
	import { tintDot } from '$lib/utils/colors';
	import { inview } from '$lib/utils/inview';

	const method = analysisMethods.find((m) => m.slug === 'pointillism')!;
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-5xl">
		<Breadcrumb parent="Analysis" parentHref="/analysis" current="Pointillism" />

		<div use:inview class="reveal">
			<div class="mb-6 h-1 w-12 rounded {tintDot[method.color]}"></div>
			<SectionHeading>Pointillism</SectionHeading>
		</div>

		<div use:inview class="prose reveal mb-12 max-w-3xl font-sans text-base leading-relaxed text-ink/70 md:text-lg">
			<p>
				This page explores a visual method inspired by pointillism to reveal the affective
				and material textures of performance. Using a custom tool called The Pointillizer,
				we gradually deconstruct and reconstruct still images from the performances, allowing
				emotional tone, gesture, and spatial relationships to emerge over time.
			</p>
			<p>
				These slow, layered visualizations invite viewers to linger with moments that are
				often overlooked — surfacing the subtle, felt dimensions of improvisation.
			</p>
		</div>

		<div use:inview class="reveal">
			<YouTubeEmbed
				id="jml-DH2araI"
				title="The Pointillizer — deconstruction and reconstruction of a performance still"
			/>
		</div>
	</div>
</section>
