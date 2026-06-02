# Moment 2 Moment

Companion site for *Moment 2 Moment* — a project reimagining teaching and learning through music, improvisation, and ensemble performance.

Static SvelteKit site, prerendered and deployed to GitHub Pages.

## Stack

- [SvelteKit 2](https://svelte.dev/docs/kit) + [Svelte 5](https://svelte.dev/) (runes)
- [Tailwind CSS v4](https://tailwindcss.com/) (configured via `@theme` in `src/app.css`)
- [`@sveltejs/adapter-static`](https://kit.svelte.dev/docs/adapter-static)
- TypeScript (strict)

## Develop

Package manager is **yarn**.

```bash
yarn install
yarn dev          # start the Vite dev server
yarn check        # svelte-kit sync + svelte-check (TS + Svelte diagnostics)
yarn check:watch
yarn build        # produce the static site in build/
yarn preview      # serve the built site locally
```

There is no test runner or linter; `yarn check` is the only static-analysis gate.

## Content

All content lives in `src/lib/data/` as plain TypeScript — there is no CMS.

- `musicians.ts`, `performances.ts`, `team.ts` — entity lists with typed `slug` fields used by dynamic routes
- `analysis.ts` — the six analysis methods, each tied to the design system via a `color: ColorTint`
- `navigation.ts` — single source of truth for the global nav

Per-topic static assets live under `static/<topic>/` (e.g. `static/musicians/`).

To add a new musician or analysis method, update the corresponding data file *and* make sure an index page links to it — prerendering runs in strict mode, so any orphan route will fail the build.

## Deploy

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the site and publishes `build/` to GitHub Pages.

The site is configured for project-page hosting at `https://<user>.github.io/moment-2-moment/` — `svelte.config.js` sets `kit.paths.base = '/moment-2-moment'` in production, and internal links and `static/` asset references throughout the code use `base` from `$app/paths`. If you rename the repo or move to a custom domain / user page, update `paths.base` to match (or set it to `''`).

## License

[MIT](./LICENSE)
