<script lang="ts">
	import { base } from '$app/paths';
	import { navItems } from '$lib/data/navigation';

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-ink/5 bg-paper-dark">
	<div class="mx-auto max-w-6xl px-6 py-16 md:px-8">
		<div class="grid gap-12 md:grid-cols-3">
			<!-- Wordmark -->
			<div>
				<a href="{base}/" class="font-serif text-3xl tracking-tight text-ink">
					Moment<span class="text-brass"> 2 </span>Moment
				</a>
				<p class="mt-4 max-w-xs font-sans text-sm leading-relaxed text-ink/50">
					A project to reimagine teaching and learning through music, improvisation, and ensemble performance.
				</p>
			</div>

			<!-- Navigation -->
			<div>
				<p class="mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-ink/40 uppercase">Navigate</p>
				<div class="flex flex-col gap-2">
					{#each navItems as item}
						<a href="{base}{item.href}" class="font-sans text-sm text-ink/60 transition-colors hover:text-ink">{item.label}</a>
					{/each}
				</div>
			</div>

			<!-- Credits -->
			<div>
				<p class="mb-4 font-sans text-xs font-semibold tracking-[0.2em] text-ink/40 uppercase">Supported by</p>
				<p class="font-sans text-sm text-ink/60">The Spencer Foundation</p>
				<p class="mt-1 font-sans text-sm text-ink/60">UCLA School of Education &amp; Information Studies</p>
			</div>
		</div>

		<div class="mt-16 border-t border-ink/5 pt-8">
			<p class="font-sans text-xs text-ink/30">
				&copy; {year} Moment 2 Moment. All rights reserved.
			</p>
		</div>
	</div>
</footer>
