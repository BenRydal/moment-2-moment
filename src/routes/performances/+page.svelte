<svelte:head>
	<title>Performances — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { performances } from '$lib/data/performances';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import YouTubeEmbed from '$lib/components/ui/YouTubeEmbed.svelte';
	import { inview } from '$lib/utils/inview';
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-4xl">
		<div use:inview class="reveal">
			<SectionHeading subtitle="Live Documentation">Performances</SectionHeading>
			<p class="mt-[-2rem] mb-20 max-w-2xl font-sans text-base leading-relaxed text-ink/60 md:text-lg">
				Spanning three years of recordings, these performances showcase the ensemble's evolving
				practices of improvisation, collaboration, and collective expression.
			</p>
		</div>

		<div class="relative">
			<div class="absolute top-0 bottom-0 left-4 w-px bg-ink/10 md:left-8"></div>

			<div class="flex flex-col gap-16">
				{#each performances as performance}
					<div use:inview class="reveal relative pl-12 md:pl-20">
						<div class="absolute left-2.5 top-2 h-3 w-3 rounded-full border-2 border-brass bg-paper md:left-6.5"></div>

						<p class="mb-2 font-sans text-xs font-semibold tracking-[0.2em] text-mist uppercase">
							{performance.date}
						</p>
						<h3 class="mb-1 font-serif text-2xl text-ink md:text-3xl">
							{performance.title}
						</h3>
						<p class="mb-4 font-sans text-sm text-brass">
							{performance.venue} — {performance.location}
						</p>
						<p class="mb-6 max-w-xl font-sans text-base leading-relaxed text-ink/60">
							{performance.description}
						</p>

						{#if performance.youtubeId}
							<YouTubeEmbed id={performance.youtubeId} title="{performance.title} — {performance.venue}" />
						{:else}
							<div class="grain flex aspect-video items-center justify-center overflow-hidden rounded-sm border border-ink/10 bg-paper-dark">
								<span class="relative z-10 px-4 text-center font-sans text-xs font-semibold tracking-[0.2em] text-ink/40 uppercase">
									Recording coming soon
								</span>
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>

		<div use:inview class="reveal mt-24 rounded-sm border border-ink/5 bg-paper-dark p-8 md:p-12">
			<h3 class="mb-3 font-serif text-xl text-ink">Constellation Chicago</h3>
			<p class="max-w-xl font-sans text-sm leading-relaxed text-ink/60">
				All performances in this series took place at Constellation, a versatile listening room
				in Chicago's Roscoe Village neighborhood. The venue's intimate setting and commitment
				to experimental and creative music made it an ideal home for the ensemble's explorations.
			</p>
		</div>
	</div>
</section>
