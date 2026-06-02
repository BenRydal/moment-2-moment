<svelte:head>
	<title>Light Trails — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { base } from '$app/paths';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import Divider from '$lib/components/ui/Divider.svelte';
	import { analysisMethods } from '$lib/data/analysis';
	import { tintDot } from '$lib/utils/colors';
	import { inview } from '$lib/utils/inview';

	const method = analysisMethods.find((m) => m.slug === 'light-trails')!;

	const photos = [
		{ src: '/analysis-light-trails/michael.jpg', subject: 'Michael Zerang' },
		{ src: '/analysis-light-trails/lisa.jpg', subject: 'Lisa Alvarado' },
		{ src: '/analysis-light-trails/zahra.jpg', subject: 'Zahra Baker' },
		{ src: '/analysis-light-trails/zahra-2.jpg', subject: 'Zahra Baker' },
		{ src: '/analysis-light-trails/unknown-1.jpg', subject: 'Light trails, Fall 2022' },
		{ src: '/analysis-light-trails/lisa-2.jpg', subject: 'Lisa Alvarado' },
		{ src: '/analysis-light-trails/joshua.jpg', subject: 'Joshua Abrams' },
		{ src: '/analysis-light-trails/hamid.jpg', subject: 'Hamid Drake' },
		{ src: '/analysis-light-trails/unknown-2.jpg', subject: 'Light trails, Fall 2022' }
	];
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-5xl">
		<Breadcrumb parent="Analysis" parentHref="/analysis" current="Light Trails" />

		<div use:inview class="reveal">
			<div class="mb-6 h-1 w-12 rounded {tintDot[method.color]}"></div>
			<SectionHeading>Light Trails</SectionHeading>
		</div>

		<div use:inview class="prose reveal mb-16 font-sans text-base leading-relaxed text-ink/70 md:text-lg">
			<p>
				Turning to our own embodied learning as researchers, we focus here on an example
				provided by Brenda Lopez, a trained documentary filmmaker who served as the handheld
				camera operator during the Fall 2022 concert. While nine stationary video cameras
				covered the event, Brenda selected when, if, and how to shoot photos and videos in
				real time on a single handheld camera — a responsive, improvisational practice running
				alongside the performance itself.
			</p>
			<p>
				Brenda's photographic choices responded directly to performer Zahra Baker's
				vocalizations, drawn from excerpts of co-design meeting conversations. The phrase
				"Get out of the way" prompted a right-to-left pan; "Go down" prompted a vertical,
				up-to-down tilt. Adjusting exposure settings to allow in more light, paired with
				these sudden camera movements, produced the colorful light trails that give the
				series its name.
			</p>

			<div class="pull-quote">
				"Colorful, vibrations, electric, echos, flow, and movement."
			</div>
		</div>

		<div use:inview class="reveal-stagger grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
			{#each photos as photo}
				<figure>
					<div class="aspect-[3/4] overflow-hidden rounded-sm bg-ink">
						<img
							src="{base}{photo.src}"
							alt="Light trails photograph — {photo.subject}, Fall 2022 performance"
							loading="lazy"
							class="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] hover:scale-[1.02]"
						/>
					</div>
					<figcaption class="mt-2 font-sans text-xs tracking-wide text-ink/40">
						{photo.subject}
					</figcaption>
				</figure>
			{/each}
		</div>

		<Divider variant="dots" />

		<div use:inview class="reveal">
			<h3 class="mb-4 font-serif text-2xl text-ink md:text-3xl">Light Trails Hanging</h3>
			<p class="mb-6 max-w-2xl font-sans text-base leading-relaxed text-ink/65 md:text-lg">
				Building from the Light Trails photographic inquiry during the Fall 2022 concert,
				the team printed selected photographs and assembled them into a hanging art piece
				using small copper rings and copper hoops at each photograph's corners — with input
				from Lisa Alvarado on the form. Designed to travel between Los Angeles and Chicago
				venues, the hanging was installed at Experimental Sound Studio in Chicago.
			</p>
			<p class="mb-8 font-sans text-xs font-semibold tracking-[0.2em] text-mist uppercase">
				Experimental Sound Studio, Chicago — July 1, 2023
			</p>
			<div class="aspect-[16/9] overflow-hidden rounded-sm bg-ink">
				<img
					src="{base}/analysis-light-trails/installation.jpg"
					alt="Light Trails hanging installation at Experimental Sound Studio, Chicago, July 2023"
					loading="lazy"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	</div>
</section>
