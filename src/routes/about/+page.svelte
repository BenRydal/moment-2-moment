<svelte:head>
	<title>About — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { base } from '$app/paths';
	import { team } from '$lib/data/team';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import ImagePlaceholder from '$lib/components/ui/ImagePlaceholder.svelte';
	import { inview } from '$lib/utils/inview';
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-6xl">
		<div use:inview class="reveal">
			<SectionHeading subtitle="The Research Team">About</SectionHeading>
			<p class="mt-[-2rem] mb-16 max-w-2xl font-sans text-base leading-relaxed text-ink/60 md:text-lg">
				Our team brings together learning scientists, educators, and filmmakers committed to
				developing more expansive approaches to teaching and learning.
			</p>
		</div>

		<div use:inview={{ threshold: 0 }} class="reveal-stagger grid gap-10 sm:grid-cols-2">
			{#each team as member}
				<div class="group">
					<div class="mb-5 aspect-square overflow-hidden rounded-sm bg-paper-dark">
						{#if member.image}
							<img
								src="{base}{member.image}"
								alt="Portrait of {member.name}"
								loading="lazy"
								class="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.02]"
							/>
						{:else}
							<ImagePlaceholder aspect="square" label={member.name} tint="sage" />
						{/if}
					</div>
					<h3 class="font-serif text-xl text-ink">{member.name}</h3>
					{#if member.role}
						<p class="mt-1 font-sans text-sm font-medium text-brass">{member.role}</p>
					{/if}
					{#if member.affiliation}
						<p class="mt-1 font-sans text-xs leading-relaxed text-ink/40">{member.affiliation}</p>
					{/if}
					<p class="mt-3 font-sans text-sm leading-relaxed text-ink/60">{member.bio}</p>
				</div>
			{/each}
		</div>

		<div use:inview class="reveal mt-24 rounded-sm border border-brass/20 bg-brass/5 p-8 md:p-12">
			<div class="flex items-start gap-4">
				<div class="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass/10">
					<svg class="h-5 w-5 text-brass" viewBox="0 0 24 24" fill="none" aria-hidden="true">
						<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
					</svg>
				</div>
				<div>
					<h3 class="font-serif text-xl text-ink">Supported by the Spencer Foundation</h3>
					<p class="mt-2 font-sans text-sm leading-relaxed text-ink/60">
						This project is funded by the Spencer Foundation, which supports research that
						contributes to the improvement of education.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
