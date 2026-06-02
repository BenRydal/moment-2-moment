<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/stores';
	import { navItems } from '$lib/data/navigation';
	import MobileMenu from './MobileMenu.svelte';

	let scrollY = $state(0);
	let mobileOpen = $state(false);
	let dropdownOpen = $state<string | null>(null);

	const scrolled = $derived(scrollY > 50);
	const path = $derived(
		$page.url.pathname.startsWith(base) ? $page.url.pathname.slice(base.length) : $page.url.pathname
	);
</script>

<svelte:window bind:scrollY />

<nav
	class="fixed top-0 right-0 left-0 z-50 transition-all duration-500 {scrolled ? 'bg-paper/90 backdrop-blur-md border-b border-ink/5' : ''}"
>
	<div class="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
		<!-- Wordmark -->
		<a href="{base}/" class="font-serif text-2xl tracking-tight text-ink transition-colors hover:text-brass">
			M<span class="text-brass">2</span>M
		</a>

		<!-- Desktop nav -->
		<div class="hidden items-center gap-8 md:flex">
			{#each navItems as item}
				{#if item.children}
					<div
						class="relative"
						role="navigation"
						onmouseenter={() => (dropdownOpen = item.label)}
						onmouseleave={() => (dropdownOpen = null)}
					>
						<a
							href="{base}{item.href}"
							class="font-sans text-sm tracking-wide text-ink/60 transition-colors hover:text-ink {path.startsWith(item.href) ? 'text-ink' : ''}"
						>
							{item.label}
							<svg class="ml-1 inline-block h-3 w-3 transition-transform" class:rotate-180={dropdownOpen === item.label} viewBox="0 0 12 12" fill="none">
								<path d="M3 5L6 8L9 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
							</svg>
						</a>

						{#if dropdownOpen === item.label}
							<div class="absolute top-full left-0 pt-2">
								<div class="min-w-48 rounded-sm border border-ink/5 bg-paper/95 p-2 shadow-lg backdrop-blur-md">
									{#each item.children as child}
										<a
											href="{base}{child.href}"
											class="block rounded-sm px-3 py-2 font-sans text-sm text-ink/60 transition-colors hover:bg-brass/5 hover:text-ink {path === child.href || path === `${child.href}/` ? 'text-ink bg-brass/5' : ''}"
										>
											{child.label}
										</a>
									{/each}
								</div>
							</div>
						{/if}
					</div>
				{:else}
					<a
						href="{base}{item.href}"
						class="font-sans text-sm tracking-wide text-ink/60 transition-colors hover:text-ink {path.startsWith(item.href) ? 'text-ink' : ''}"
					>
						{item.label}
					</a>
				{/if}
			{/each}
		</div>

		<!-- Mobile hamburger -->
		<button
			class="flex flex-col gap-1.5 p-2 md:hidden"
			onclick={() => (mobileOpen = !mobileOpen)}
			aria-label="Toggle menu"
		>
			<span class="block h-px w-5 bg-ink transition-all" class:translate-y-[3.5px]={mobileOpen} class:rotate-45={mobileOpen}></span>
			<span class="block h-px w-5 bg-ink transition-all" class:opacity-0={mobileOpen}></span>
			<span class="block h-px w-5 bg-ink transition-all" class:-translate-y-[3.5px]={mobileOpen} class:-rotate-45={mobileOpen}></span>
		</button>
	</div>
</nav>

<MobileMenu bind:open={mobileOpen} />

<!-- Spacer for fixed nav -->
<div class="h-16"></div>
