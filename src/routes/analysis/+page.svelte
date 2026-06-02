<svelte:head>
	<title>Analysis — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { analysisMethods } from '$lib/data/analysis';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import AnalysisCard from '$lib/components/analysis/AnalysisCard.svelte';
	import { inview } from '$lib/utils/inview';
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-6xl">
		<div use:inview class="reveal">
			<SectionHeading subtitle="Analytical Approaches">Analysis</SectionHeading>
			<p class="mt-[-2rem] mb-16 max-w-2xl font-sans text-base leading-relaxed text-ink/60 md:text-lg">
				We employ six innovative analytical methods to understand improvisation from multiple
				perspectives—each offering a unique lens on the ensemble's creative practice.
			</p>
		</div>

		<div use:inview class="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each analysisMethods as method}
				<AnalysisCard {method} />
			{/each}
		</div>
	</div>
</section>
