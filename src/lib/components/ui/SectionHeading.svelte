<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		subtitle?: string;
		children: Snippet;
	}

	let { subtitle, children }: Props = $props();
</script>

<div class="mb-12 md:mb-16">
	{#if subtitle}
		<p class="mb-3 font-sans text-xs font-semibold tracking-[0.2em] text-mist uppercase">
			{subtitle}
		</p>
	{/if}
	<h2 class="font-serif text-3xl leading-tight text-ink md:text-4xl lg:text-5xl">
		{@render children()}
	</h2>
	<div class="mt-6 h-px w-16 bg-brass"></div>
</div>
