<script lang="ts">
	interface Props {
		id: string;
		title: string;
	}

	let { id, title }: Props = $props();
</script>

<div class="aspect-video overflow-hidden rounded-sm bg-ink">
	<iframe
		src="https://www.youtube-nocookie.com/embed/{id}"
		{title}
		loading="lazy"
		allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
		referrerpolicy="strict-origin-when-cross-origin"
		allowfullscreen
		class="h-full w-full"
	></iframe>
</div>
