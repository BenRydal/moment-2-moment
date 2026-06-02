<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/stores';
	import { navItems } from '$lib/data/navigation';
	import { slide } from 'svelte/transition';

	interface Props {
		open: boolean;
	}

	let { open = $bindable() }: Props = $props();

	let expandedItem = $state<string | null>(null);

	function toggleExpand(label: string) {
		expandedItem = expandedItem === label ? null : label;
	}

	// Close menu on navigation
	let prevPathname = $state($page.url.pathname);
	$effect(() => {
		const current = $page.url.pathname;
		if (current !== prevPathname) {
			prevPathname = current;
			open = false;
			expandedItem = null;
		}
	});

	const path = $derived(
		$page.url.pathname.startsWith(base) ? $page.url.pathname.slice(base.length) : $page.url.pathname
	);
</script>

{#if open}
	<!-- Backdrop -->
	<button
		class="fixed inset-0 z-40 bg-ink/20 backdrop-blur-sm"
		onclick={() => (open = false)}
		aria-label="Close menu"
		transition:slide={{ duration: 300 }}
	></button>

	<!-- Menu panel -->
	<div
		class="fixed top-16 right-0 bottom-0 left-0 z-40 overflow-y-auto bg-paper"
		transition:slide={{ duration: 400 }}
	>
		<div class="px-6 py-8">
			<div class="flex flex-col gap-1">
				{#each navItems as item}
					{#if item.children}
						<button
							class="flex w-full items-center justify-between py-3 font-serif text-2xl text-ink"
							onclick={() => toggleExpand(item.label)}
						>
							{item.label}
							<svg class="h-4 w-4 transition-transform" class:rotate-180={expandedItem === item.label} viewBox="0 0 12 12" fill="none">
								<path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
							</svg>
						</button>
						{#if expandedItem === item.label}
							<div class="ml-4 flex flex-col gap-1 border-l border-brass/20 pl-4" transition:slide={{ duration: 200 }}>
								<a
									href="{base}{item.href}"
									class="py-2 font-sans text-base text-ink/60 transition-colors hover:text-ink"
								>
									All {item.label}
								</a>
								{#each item.children as child}
									<a
										href="{base}{child.href}"
										class="py-2 font-sans text-base text-ink/60 transition-colors hover:text-ink {path === child.href || path === `${child.href}/` ? 'text-ink' : ''}"
									>
										{child.label}
									</a>
								{/each}
							</div>
						{/if}
					{:else}
						<a
							href="{base}{item.href}"
							class="py-3 font-serif text-2xl text-ink transition-colors hover:text-brass {path.startsWith(item.href) ? 'text-brass' : ''}"
						>
							{item.label}
						</a>
					{/if}
				{/each}
			</div>

			<div class="mt-12 border-t border-ink/10 pt-8">
				<p class="font-sans text-xs tracking-wide text-ink/40 uppercase">
					Supported by the Spencer Foundation
				</p>
			</div>
		</div>
	</div>
{/if}
