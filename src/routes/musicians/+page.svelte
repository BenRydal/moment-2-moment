<svelte:head>
	<title>Musicians — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { base } from '$app/paths';
	import { musicians } from '$lib/data/musicians';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Tag from '$lib/components/ui/Tag.svelte';
	import { inview } from '$lib/utils/inview';
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-6xl">
		<div use:inview class="reveal">
			<SectionHeading subtitle="The Ensemble">Musicians</SectionHeading>
			<p class="mt-[-2rem] mb-16 max-w-2xl font-sans text-base leading-relaxed text-ink/60 md:text-lg">
				This ensemble of improvisational musicians brings a wealth of experience, creativity,
				and collaborative insight to the project.
			</p>
		</div>

		<div use:inview class="reveal-stagger grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
			{#each musicians as musician}
				<a
					href="{base}/musicians/{musician.slug}"
					class="group block"
				>
					<div class="aspect-[3/4] overflow-hidden rounded-sm bg-paper-dark transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:-translate-y-1">
						<img
							src="{base}{musician.image}"
							alt="Portrait of {musician.name}"
							loading="lazy"
							class="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
						/>
					</div>
					<h3 class="mt-4 font-serif text-xl text-ink transition-colors group-hover:text-brass">
						{musician.name}
					</h3>
					<div class="mt-2 flex flex-wrap gap-1.5">
						{#each musician.instruments as instrument}
							<Tag>{instrument}</Tag>
						{/each}
					</div>
					<p class="mt-3 font-sans text-sm leading-relaxed text-ink/50">
						{musician.shortBio}
					</p>
				</a>
			{/each}
		</div>
	</div>
</section>
