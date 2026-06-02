<script lang="ts">
	import { base } from '$app/paths';
	import { inview } from '$lib/utils/inview';
</script>

<section class="grain relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-ink">
	<img
		src="{base}/hero.jpg"
		alt=""
		aria-hidden="true"
		class="absolute inset-0 h-full w-full object-cover opacity-70"
	/>
	<div class="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/40 to-ink/20"></div>
	<div class="absolute inset-0 opacity-20" style="background: radial-gradient(ellipse at 30% 60%, var(--color-indigo) 0%, transparent 60%);"></div>

	<div class="relative z-10 px-6 text-center md:px-8">
		<div use:inview class="reveal">
			<p class="mb-6 font-sans text-xs font-semibold tracking-[0.3em] text-paper/50 uppercase">
				A Spencer Foundation Project
			</p>
			<h1 class="font-serif text-6xl leading-[0.95] text-paper md:text-8xl lg:text-9xl">
				Moment
				<span class="block text-brass">2</span>
				Moment
			</h1>
			<p class="mx-auto mt-8 max-w-lg font-sans text-lg leading-relaxed text-paper/70 md:text-xl">
				Reimagining Teaching and Learning through Music, Improvisation, and Ensemble Performance
			</p>
		</div>

		<div class="mt-16 animate-bounce">
			<svg class="mx-auto h-6 w-6 text-paper/40" viewBox="0 0 24 24" fill="none">
				<path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
		</div>
	</div>

	<div class="absolute right-0 bottom-0 left-0 z-10 h-32 bg-gradient-to-t from-paper to-transparent"></div>
</section>
