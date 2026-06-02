<script lang="ts">
	import type { Snippet } from 'svelte';
	import { type ColorTint, tintText } from '$lib/utils/colors';

	interface Props {
		color?: ColorTint;
		children: Snippet;
	}

	let { color = 'brass', children }: Props = $props();
</script>

<span class="inline-block rounded-full border px-3 py-1 font-sans text-xs font-medium tracking-wide {tintText[color]}">
	{@render children()}
</span>
