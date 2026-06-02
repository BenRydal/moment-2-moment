<svelte:head>
	<title>Data Collage — Moment 2 Moment</title>
</svelte:head>

<script lang="ts">
	import { base } from '$app/paths';
	import SectionHeading from '$lib/components/ui/SectionHeading.svelte';
	import Breadcrumb from '$lib/components/ui/Breadcrumb.svelte';
	import Divider from '$lib/components/ui/Divider.svelte';
	import { analysisMethods } from '$lib/data/analysis';
	import { tintDot } from '$lib/utils/colors';
	import { inview } from '$lib/utils/inview';

	const method = analysisMethods.find((m) => m.slug === 'collage')!;

	const collages = [
		{ src: '/analysis-collage/collage-1.jpg', label: 'Collage I' },
		{ src: '/analysis-collage/collage-2.jpg', label: 'Collage II' },
		{ src: '/analysis-collage/collage-3.jpg', label: 'Collage III' }
	];
</script>

<section class="px-6 py-24 md:px-8 md:py-32">
	<div class="mx-auto max-w-5xl">
		<Breadcrumb parent="Analysis" parentHref="/analysis" current="Collage" />

		<div use:inview class="reveal">
			<div class="mb-6 h-1 w-12 rounded {tintDot[method.color]}"></div>
			<SectionHeading subtitle="Arts Based Educational Research">Data Collage</SectionHeading>
		</div>

		<div use:inview class="prose reveal mb-16 max-w-3xl font-sans text-base leading-relaxed text-ink/70 md:text-lg">
			<p>
				Drawing on socio-cultural theory (Rogoff, 2014; Williams et al., 2020), we understand
				identity development as both an individual and collective process, contextualized
				within cultural activity, and spanning across time.
			</p>
			<p>
				Learning alongside collaborating artists, we are coming to understand identity
				development as an ongoing process linked across generations and connected to
				"the divine art of living." The creative arts, and in particular improvisational
				musicing, are important spaces for identity-work across the lifespan.
			</p>

			<div class="pull-quote">
				"The divine art of living."
			</div>

			<p>
				Collaborations that create conditions for storying histories of relations and
				enacting creative practices provide opportunities for artists who are considered
				experts in their craft and have performed together for multiple decades to see
				new possibilities in their practice and conceptions of self.
			</p>
			<p>
				Through our arts-based analysis we position artful-inquiry processes (Flint et al.,
				2025) as conceptual tools from across disciplines to challenge assumptions and
				offer new opportunities to engage with embodied analytic methods — and to surface
				and problematize assumptions of researcher positionality.
			</p>
		</div>

		<div use:inview class="reveal-stagger grid grid-cols-1 gap-8 md:grid-cols-2">
			{#each collages as collage}
				<figure>
					<div class="flex aspect-[4/5] items-center justify-center overflow-hidden rounded-sm bg-paper-dark p-6">
						<img
							src="{base}{collage.src}"
							alt="Arts-based research collage — {collage.label}"
							loading="lazy"
							class="max-h-full max-w-full"
						/>
					</div>
					<figcaption class="mt-3 font-sans text-xs tracking-wide text-ink/40">
						{collage.label}
					</figcaption>
				</figure>
			{/each}
		</div>

		<Divider variant="dots" />

		<div use:inview class="reveal rounded-sm border border-brass-light/30 bg-brass-light/5 p-8 md:p-12">
			<h3 class="mb-6 font-sans text-xs font-semibold tracking-[0.3em] text-brass uppercase">
				Research Questions
			</h3>
			<div class="flex flex-col gap-5 font-serif text-base leading-relaxed text-ink/75 italic md:text-lg">
				<p>
					We ask; how can we draw on participants' own domains of work and practices to
					(re)present video data in order to better understand or gain different
					perspectives on in-the-moment participation/collaboration and the powered
					relations within the project?
				</p>
				<p>
					And, what does presenting data in new and rigorous artful ways (e.g., collage,
					rotoscoping, quilts, zines) afford analysis with an eye to power?
				</p>
			</div>
			<p class="mt-8 border-t border-brass-light/30 pt-6 font-sans text-xs font-semibold tracking-[0.2em] text-ink/60 uppercase">
				These analyses are iterative, reciprocal, and ongoing.
			</p>
		</div>
	</div>
</section>
