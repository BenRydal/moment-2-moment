<script lang="ts">
	import { base } from '$app/paths';

	interface Props {
		parent: string;
		parentHref: string;
		current: string;
	}

	let { parent, parentHref, current }: Props = $props();
</script>

<nav class="mb-8">
	<a href="{base}{parentHref}" class="font-sans text-xs font-medium tracking-wide text-mist uppercase transition-colors hover:text-ink">
		{parent}
	</a>
	<span class="mx-2 text-ink/20">/</span>
	<span class="font-sans text-xs font-medium tracking-wide text-ink/60 uppercase">{current}</span>
</nav>
