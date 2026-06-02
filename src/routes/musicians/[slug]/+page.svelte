<script lang="ts">
	import { base } from '$app/paths';
	import Tag from '$lib/components/ui/Tag.svelte';
	import ArrowIcon from '$lib/components/ui/ArrowIcon.svelte';
	import { inview } from '$lib/utils/inview';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const musician = $derived(data.musician);
</script>

<svelte:head>
	<title>{musician.name} — Moment 2 Moment</title>
</svelte:head>

<section class="grain relative flex min-h-[60vh] items-end overflow-hidden bg-ink">
	<img
		src="{base}{musician.image}"
		alt=""
		aria-hidden="true"
		class="absolute inset-0 h-full w-full object-cover opacity-30"
	/>
	<div class="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/30"></div>
	<div class="relative z-10 w-full px-6 pb-16 pt-32 md:px-8">
		<div class="mx-auto max-w-6xl">
			<a href="{base}/musicians" class="mb-6 inline-flex items-center gap-2 font-sans text-xs font-medium tracking-wide text-paper/40 uppercase transition-colors hover:text-paper/70">
				<ArrowIcon direction="left" />
				All Musicians
			</a>
			<h1 class="font-serif text-5xl text-paper md:text-6xl lg:text-7xl">{musician.name}</h1>
			<div class="mt-4 flex flex-wrap gap-2">
				{#each musician.instruments as instrument}
					<Tag color="brass">{instrument}</Tag>
				{/each}
			</div>
		</div>
	</div>
	<div class="absolute right-0 bottom-0 left-0 h-32 bg-gradient-to-t from-paper to-transparent"></div>
</section>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-6xl">
		<div class="grid gap-12 lg:grid-cols-5">
			<div use:inview class="reveal lg:col-span-3">
				<p class="prose font-sans text-base leading-relaxed text-ink/70 md:text-lg">{musician.bio}</p>
			</div>
			<div use:inview class="reveal lg:col-span-2">
				<div class="aspect-[3/4] overflow-hidden rounded-sm bg-paper-dark">
					<img
						src="{base}{musician.image}"
						alt="Portrait of {musician.name}"
						loading="lazy"
						class="h-full w-full object-cover"
					/>
				</div>
			</div>
		</div>
	</div>
</section>
