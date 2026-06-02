<script lang="ts">
	interface Props {
		direction?: 'right' | 'left';
		class?: string;
	}

	let { direction = 'right', class: className = 'h-3 w-3' }: Props = $props();

	const path = $derived(
		direction === 'right' ? 'M2 6H10M10 6L7 3M10 6L7 9' : 'M10 6H2M2 6L5 3M2 6L5 9'
	);
</script>

<svg class={className} viewBox="0 0 12 12" fill="none" aria-hidden="true">
	<path d={path} stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
</svg>
