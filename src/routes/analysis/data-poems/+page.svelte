<svelte:head>
	<title>Data Poems — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { base } from '$app/paths';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import Divider from '$lib/components/ui/Divider.svelte';
	import { analysisMethods } from '$lib/data/analysis';
	import { tintDot } from '$lib/utils/colors';
	import { inview } from '$lib/utils/inview';

	const method = analysisMethods.find((m) => m.slug === 'data-poems')!;
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-5xl">
		<Breadcrumb parent="Analysis" parentHref="/analysis" current="Data Poems" />

		<div use:inview class="reveal">
			<div class="mb-6 h-1 w-12 rounded {tintDot[method.color]}"></div>
			<SectionHeading subtitle="Poetic Inquiry">Data Poems</SectionHeading>
		</div>

		<div use:inview class="prose reveal mb-16 max-w-3xl font-sans text-base leading-relaxed text-ink/70 md:text-lg">
			<p>
				Upon reviewing and analyzing the video data of concerts 1 and 2, we transcribed
				the poetic language that Zahra performed and identified the source material — the
				substrate — of her performed poetry.
			</p>
			<p>
				Zahra used language from the ongoing co-design meetings, in which the collaborating
				artists met with Dr. Ananda Marin regularly to discuss their axiological and
				ontological beliefs about relationships, kin, collaboration, and improvisation.
			</p>
			<p>
				Upon reading the transcript of the performances, we identified the source quotes
				from which Zahra pulled to generate her spoken word performances. As researchers,
				we pasted those direct quotes from the co-design meetings into a word processing
				document — not chronologically as they occurred during the meetings, but as they
				appeared in the performed poem.
			</p>
			<p>
				We then used the "blackout poetry" practice to remove extraneous language and
				reveal an underlying poem.
			</p>

			<div class="pull-quote">
				"These poems can be interpreted as an artful inquiry approach to analysis as well
				as a creative approach to analysis and interpretation."
			</div>
		</div>

		<div use:inview class="reveal-stagger grid grid-cols-1 gap-6 lg:grid-cols-3">
			<figure class="lg:col-span-2">
				<div class="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-sm bg-paper-dark p-4 md:p-6">
					<img
						src="{base}/analysis-data-poems/full-poem.png"
						alt="The full revealed blackout poem, derived from co-design meeting transcripts"
						loading="lazy"
						class="max-h-full max-w-full"
					/>
				</div>
				<figcaption class="mt-2 font-sans text-xs tracking-wide text-ink/40">
					The revealed poem — full view.
				</figcaption>
			</figure>
			<figure class="lg:col-span-1">
				<div class="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-sm bg-paper-dark p-4 md:p-6">
					<img
						src="{base}/analysis-data-poems/small-poem.png"
						alt="An excerpt or detail view of the blackout poem"
						loading="lazy"
						class="max-h-full max-w-full"
					/>
				</div>
				<figcaption class="mt-2 font-sans text-xs tracking-wide text-ink/40">
					Excerpt — detail view.
				</figcaption>
			</figure>
		</div>

		<Divider variant="dots" />

		<div use:inview class="reveal">
			<h3 class="mb-4 font-serif text-2xl text-ink md:text-3xl">Source Material</h3>
			<p class="mb-6 max-w-2xl font-sans text-base leading-relaxed text-ink/65 md:text-lg">
				The poem above begins not as a poem but as a working document: direct quotes from
				the co-design meetings, pasted in the order Zahra spoke them in performance.
				Blackout passes over that document reveal the form beneath.
			</p>
			<div class="aspect-[16/9] overflow-hidden rounded-sm bg-paper-dark">
				<img
					src="{base}/analysis-data-poems/background.jpg"
					alt="Source transcript of co-design meeting quotes from which the poem was derived"
					loading="lazy"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	</div>
</section>
