<script lang="ts">
	import { type ColorTint, tintBg } from '$lib/utils/colors';

	interface Props {
		aspect?: 'portrait' | 'landscape' | 'square' | 'wide';
		label?: string;
		tint?: ColorTint;
	}

	let { aspect = 'landscape', label = '', tint = 'brass' }: Props = $props();

	const aspectClasses: Record<string, string> = {
		portrait: 'aspect-[3/4]',
		landscape: 'aspect-[4/3]',
		square: 'aspect-square',
		wide: 'aspect-[16/9]'
	};
</script>

<div
	class="grain relative overflow-hidden rounded-sm border {aspectClasses[aspect]} {tintBg[tint]} flex items-center justify-center"
>
	{#if label}
		<span class="relative z-10 px-4 text-center font-sans text-sm tracking-wide text-ink/30 uppercase">
			{label}
		</span>
	{/if}
	<div class="absolute inset-0 opacity-[0.03]" style="background-image: radial-gradient(circle at 20% 50%, var(--color-brass) 0%, transparent 50%), radial-gradient(circle at 80% 20%, var(--color-indigo) 0%, transparent 50%);"></div>
</div>
