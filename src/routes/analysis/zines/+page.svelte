<svelte:head>
	<title>Zines — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { base } from '$app/paths';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import Divider from '$lib/components/ui/Divider.svelte';
	import { analysisMethods } from '$lib/data/analysis';
	import { tintDot } from '$lib/utils/colors';
	import { inview } from '$lib/utils/inview';

	const method = analysisMethods.find((m) => m.slug === 'zines')!;

	const spreads = [
		{
			singleSrc: '/analysis-zines/collaboration.jpg',
			unfoldedSrc: '/analysis-zines/8-panel-zine-1.jpg',
			singleCaption: "Collaboration is “flowing together in time”"
		},
		{
			singleSrc: '/analysis-zines/vessel.jpg',
			unfoldedSrc: '/analysis-zines/8-panel-zine-2.jpg',
			singleCaption: "“A vessel for the spirit”"
		}
	];
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-5xl">
		<Breadcrumb parent="Analysis" parentHref="/analysis" current="Zines" />

		<div use:inview class="reveal">
			<div class="mb-6 h-1 w-12 rounded {tintDot[method.color]}"></div>
			<SectionHeading>Zines</SectionHeading>
		</div>

		<div use:inview class="prose reveal mb-16 font-sans text-base leading-relaxed text-ink/70 md:text-lg">
			<p>
				As a research team, we began making Mini Analytic Zines as a way into the co-design
				meetings. The conversations are wide-reaching, theoretically dense, and spiritually
				laden — a data corpus that does not lend itself immediately to traditional methods of
				coding. We developed an arts-based analytic method of creating analytic zines as a
				way into the data analysis, to identify top-level themes throughout the data corpus.
			</p>

			<div class="pull-quote">
				"A data corpus that does not lend itself immediately to traditional methods of coding."
			</div>

			<p>
				Researchers listen to co-design meetings while in motion — walking, driving, moving
				from place to place — jotting notes about salient phrases, people, places, or general
				stories that were discussed. Upon listening, the researchers record a voice memo or
				write an analytic memorandum.
			</p>
			<p>
				Reviewing those notes, the team identifies between 5 and 8 primary stories or ideas
				from the meeting, and orders the stories intentionally. The zine is then drafted,
				sketched, and generated on 8.5×11" paper, folded into 8 panels — a front and back
				cover, with three two-page spreads within.
			</p>
		</div>

		<div use:inview class="reveal-stagger flex flex-col gap-12">
			{#each spreads as spread}
				<div class="grid grid-cols-1 gap-6 lg:grid-cols-3">
					<figure class="lg:col-span-1">
						<div class="aspect-[4/5] overflow-hidden rounded-sm bg-paper-dark">
							<img
								src="{base}{spread.singleSrc}"
								alt="Single zine page — {spread.singleCaption}"
								loading="lazy"
								class="h-full w-full object-cover"
							/>
						</div>
						<figcaption class="mt-2 font-sans text-xs tracking-wide text-ink/40">
							{spread.singleCaption} — single zine page
						</figcaption>
					</figure>
					<figure class="lg:col-span-2">
						<div class="aspect-[3/2] overflow-hidden rounded-sm bg-paper-dark">
							<img
								src="{base}{spread.unfoldedSrc}"
								alt="Unfolded 8-panel zine for the theme: {spread.singleCaption}"
								loading="lazy"
								class="h-full w-full object-cover"
							/>
						</div>
						<figcaption class="mt-2 font-sans text-xs tracking-wide text-ink/40">
							Unfolded, 8-panel zine
						</figcaption>
					</figure>
				</div>
			{/each}
		</div>

		<Divider variant="dots" />

		<div use:inview class="reveal rounded-sm border border-sage/20 bg-sage/5 p-8 md:p-12">
			<h3 class="mb-4 font-serif text-xl text-ink md:text-2xl">How the zines are used</h3>
			<p class="mb-6 max-w-2xl font-sans text-sm leading-relaxed text-ink/65 md:text-base">
				Once made, these zines circulate through the project in three ways — each opening
				the data to a different kind of reading.
			</p>
			<ul class="flex flex-col gap-3 font-sans text-sm text-ink/65 md:text-base">
				<li class="flex items-start gap-3">
					<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"></span>
					<span>Shared with the co-designers as a form of member checking.</span>
				</li>
				<li class="flex items-start gap-3">
					<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"></span>
					<span>Used among the team to compare and analyze different interpretations of the same data.</span>
				</li>
				<li class="flex items-start gap-3">
					<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage"></span>
					<span>As a starting point from which to delve into thematic analysis throughout the data corpus.</span>
				</li>
			</ul>
		</div>
	</div>
</section>
