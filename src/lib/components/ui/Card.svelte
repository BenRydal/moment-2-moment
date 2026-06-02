<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		href?: string;
		children: Snippet;
	}

	let { href, children }: Props = $props();
</script>

{#if href}
	<a
		{href}
		class="group block rounded-sm bg-paper transition-all duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-lg hover:shadow-ink/5"
	>
		{@render children()}
	</a>
{:else}
	<div class="rounded-sm bg-paper">
		{@render children()}
	</div>
{/if}
