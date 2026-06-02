<script lang="ts">
	import { base } from '$app/paths';
	import type { AnalysisMethod } from '$lib/data/analysis';
	import ArrowIcon from '$lib/components/ui/ArrowIcon.svelte';

	interface Props {
		method: AnalysisMethod;
	}

	let { method }: Props = $props();

	const image = $derived(method.image.startsWith('http') ? method.image : `${base}${method.image}`);
</script>

<a
	href="{base}/analysis/{method.slug}"
	class="group flex flex-col overflow-hidden rounded-sm border border-ink/5 bg-paper transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
>
	<div class="aspect-[4/3] overflow-hidden bg-paper-dark">
		<img
			src={image}
			alt="{method.title} preview"
			loading="lazy"
			class="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
		/>
	</div>
	<div class="flex flex-1 flex-col p-6 md:p-8">
		<h3 class="mb-3 font-serif text-xl text-ink transition-colors group-hover:text-brass">
			{method.title}
		</h3>
		<p class="font-sans text-sm leading-relaxed text-ink/55">
			{method.shortDescription}
		</p>
		<span class="mt-4 inline-flex items-center gap-1 font-sans text-xs font-medium tracking-wide text-brass uppercase opacity-0 transition-all group-hover:opacity-100 group-hover:gap-2">
			View
			<ArrowIcon />
		</span>
	</div>
</a>
