<script lang="ts">
	interface Props {
		variant?: 'line' | 'dots' | 'brass';
	}

	let { variant = 'line' }: Props = $props();
</script>

{#if variant === 'dots'}
	<div class="flex items-center justify-center gap-2 py-8">
		<span class="h-1 w-1 rounded-full bg-brass/40"></span>
		<span class="h-1 w-1 rounded-full bg-brass/60"></span>
		<span class="h-1 w-1 rounded-full bg-brass/40"></span>
	</div>
{:else if variant === 'brass'}
	<div class="py-8">
		<div class="h-px w-full bg-gradient-to-r from-transparent via-brass/30 to-transparent"></div>
	</div>
{:else}
	<div class="py-8">
		<div class="h-px w-full bg-ink/10"></div>
	</div>
{/if}
