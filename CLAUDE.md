# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **yarn** (a `yarn.lock` is committed; CI uses `yarn install --frozen-lockfile`).

- `yarn dev` — start the Vite dev server
- `yarn build` — produce the static site in `build/`
- `yarn preview` — serve the built site locally
- `yarn check` — run `svelte-kit sync` then `svelte-check` (TypeScript + Svelte diagnostics). Use `yarn check:watch` while editing.

There is no test runner or linter configured. `yarn check` is the only static-analysis gate.

## Architecture

This is a **SvelteKit 2 + Svelte 5 + Tailwind v4** static site about the *Moment 2 Moment* music research project. It is prerendered with `@sveltejs/adapter-static` and deployed to GitHub Pages via `.github/workflows/deploy.yml` (push to `main`).

### Prerendering contract

- `src/routes/+layout.ts` sets `prerender = true` and `trailingSlash = 'always'`. **Every route must be reachable from a link the crawler can follow**, otherwise the build fails in strict mode (`strict: true` in `svelte.config.js`).
- Dynamic routes (e.g. `src/routes/musicians/[slug]/`) prerender by enumerating entries from the data modules in `src/lib/data/`. When you add a new musician/analysis method, add it to the corresponding data file *and* ensure an index page links to it — otherwise its slug won't be crawled.
- Output goes to `build/`; `fallback: '404.html'` is configured for GitHub Pages.

### Content model

There is no CMS or backend. All content is plain TypeScript in `src/lib/data/`:

- `musicians.ts`, `performances.ts`, `team.ts` — entity lists with typed `slug` fields used by dynamic routes.
- `analysis.ts` — the six analysis methods. Each has a `color: ColorTint` that ties it to the design system.
- `navigation.ts` — the single source of truth for the global nav (consumed by `Nav.svelte` and `MobileMenu.svelte`).

Static assets per topic live under `static/<topic>/` (e.g. `static/musicians/`, `static/analysis-light-trails/`). These are served from the site root.

### Design system

Tailwind v4 is configured **entirely via `@theme` in `src/app.css`** — there is no `tailwind.config.js`. Custom palette tokens (`--color-brass`, `--color-indigo`, `--color-rust`, `--color-sage`, `--color-mist`, `--color-brass-light`, `--color-ink`, `--color-paper`) become utility classes like `bg-brass`, `text-indigo`, `border-l-rust`.

`src/lib/utils/colors.ts` defines the `ColorTint` union and four maps (`tintBg`, `tintText`, `tintDot`, `tintBorder`) that translate a tint into a class string. **When introducing a new color, update both `app.css` and all four maps** so components that accept `tint`/`color` props stay in sync.

### Components

- `src/lib/components/layout/` — `Nav.svelte`, `MobileMenu.svelte`, `Footer.svelte`. Nav reads from `navigation.ts` and renders the Analysis submenu from `navItem.children`.
- `src/lib/components/ui/` — reusable primitives (`Card`, `Tag`, `SectionHeading`, `Divider`, `Breadcrumb`, `ImagePlaceholder`). `ImagePlaceholder` is used in lieu of real imagery in many pages and accepts the same `ColorTint`.
- `src/lib/components/home/`, `analysis/`, `musicians/` — page-specific composites.

Components are Svelte 5 and use **runes** (`$props()`, `$state()`, etc.) — not the legacy `export let` API.

### Scroll-reveal pattern

The `inview` action in `src/lib/utils/inview.ts` shares `IntersectionObserver` instances (keyed by threshold). Add `class="reveal"` (or `reveal-stagger` on a parent) plus `use:inview` to any element; the action toggles `.visible` once on intersection and then unobserves. CSS for `.reveal`, `.reveal.visible`, and the staggered `:nth-child` delays lives in `app.css`.

### Other conventions

- TypeScript is strict (`strict: true`, `checkJs: true`). The `$lib` and `$types` aliases come from SvelteKit — `$types` is generated, so run `yarn check` (which runs `svelte-kit sync`) if type imports look unresolved.
- Fonts (Instrument Serif + Inter) are loaded via Google Fonts in `src/routes/+layout.svelte`.
- The `.grain` utility in `app.css` adds an inline-SVG noise overlay; it's used on hero sections and placeholders.
