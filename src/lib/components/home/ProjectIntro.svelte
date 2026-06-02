<script lang="ts">
	import { base } from '$app/paths';
	import ArrowIcon from '$lib/components/ui/ArrowIcon.svelte';
	import { inview } from '$lib/utils/inview';

	const features = [
		{
			title: 'Musicians',
			description: 'Five improvisational artists bringing decades of creative practice to the ensemble.',
			href: '/musicians',
			image: '/overview/musicians.jpg',
			alt: 'The Moment 2 Moment ensemble'
		},
		{
			title: 'Performances',
			description: "Three years of concerts documenting the ensemble's evolving collaborative practice.",
			href: '/performances',
			image: '/overview/performances.jpg',
			alt: 'Live performance at Constellation Chicago'
		},
		{
			title: 'Analysis',
			description: 'Six innovative methods for understanding improvisation — from spatial mapping to data poetry.',
			href: '/analysis',
			image: '/overview/analysis.jpg',
			alt: 'Analytical visualization of musician movement'
		},
		{
			title: 'About',
			description: 'The research team, project context, and acknowledgments.',
			href: '/about',
			image: '/overview/stories.jpg',
			alt: 'Stories and the research team behind Moment 2 Moment'
		}
	];
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-6xl">
		<div use:inview class="reveal mx-auto max-w-3xl text-center">
			<p class="mb-4 font-sans text-xs font-semibold tracking-[0.3em] text-mist uppercase">About the Research</p>
			<p class="font-serif text-2xl leading-relaxed text-ink/85 md:text-3xl md:leading-relaxed">
				Moment 2 Moment is a participatory design project that explores how people
				collaborate and improvise together — both in the moment and over time.
			</p>
			<div class="mx-auto mt-8 h-px w-16 bg-brass"></div>
			<p class="mt-8 font-sans text-base leading-relaxed text-ink/65 md:text-lg">
				The project examines how groups utilize resources including space, relationships,
				and tools during creative collaboration. Our research frames learning as contextual,
				social, dynamic, and interconnected with environments and relationships. By studying
				improvisational musicians in Chicago, we investigate how collaborative creativity
				unfolds in real time and how it can inform new approaches to teaching and learning.
			</p>
		</div>

		<div use:inview class="reveal mt-24 mb-12 text-center">
			<p class="mb-3 font-sans text-xs font-semibold tracking-[0.3em] text-mist uppercase">
				Site Organization
			</p>
			<h2 class="font-serif text-3xl text-ink md:text-4xl">Where to begin</h2>
		</div>

		<div use:inview class="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each features as feature}
				<a href="{base}{feature.href}" class="group block">
					<div class="aspect-[3/4] overflow-hidden rounded-sm bg-paper-dark">
						<img
							src="{base}{feature.image}"
							alt={feature.alt}
							loading="lazy"
							class="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
						/>
					</div>
					<h3 class="mt-5 font-serif text-xl text-ink transition-colors group-hover:text-brass md:text-2xl">
						{feature.title}
					</h3>
					<p class="mt-2 font-sans text-sm leading-relaxed text-ink/55">
						{feature.description}
					</p>
					<span class="mt-3 inline-flex items-center gap-1 font-sans text-xs font-medium tracking-wide text-brass uppercase transition-all group-hover:gap-2">
						Explore
						<ArrowIcon />
					</span>
				</a>
			{/each}
		</div>
	</div>
</section>
