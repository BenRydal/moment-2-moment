# Moment 2 Moment

[![Deploy to GitHub Pages](https://github.com/BenRydal/moment-2-moment/actions/workflows/deploy.yml/badge.svg)](https://github.com/BenRydal/moment-2-moment/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Live site](https://img.shields.io/badge/site-benrydal.github.io%2Fmoment--2--moment-black)](https://benrydal.github.io/moment-2-moment/)

Companion website for *Moment 2 Moment* — a research project reimagining teaching and learning through music, improvisation, and ensemble performance. Funded by the Spencer Foundation.

**Live site:** https://benrydal.github.io/moment-2-moment/

---

## Stack

[![Svelte](https://img.shields.io/badge/Svelte-5-FF3E00?logo=svelte&logoColor=white)](https://svelte.dev/)
[![SvelteKit](https://img.shields.io/badge/SvelteKit-2-FF3E00?logo=svelte&logoColor=white)](https://kit.svelte.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

A statically-prerendered SvelteKit site — no backend, no database, no CMS. Deployed to GitHub Pages on every push to `main`.

- **[SvelteKit 2](https://svelte.dev/docs/kit) + [Svelte 5](https://svelte.dev/) (runes API)** — component framework
- **[`@sveltejs/adapter-static`](https://kit.svelte.dev/docs/adapter-static)** — full static prerendering, strict mode
- **[Tailwind CSS v4](https://tailwindcss.com/)** — configured via `@theme` directives in `src/app.css` (no `tailwind.config.js`)
- **TypeScript** — `strict: true`, `checkJs: true`

---

## Getting started

### Prerequisites

| Tool | Version | Why |
|------|---------|-----|
| **Git** | any recent | to clone |
| **Node.js** | 20+ (22 LTS recommended) | runtime for the dev server and build |
| **Yarn Classic (v1)** | `npm install -g yarn` | the repo's lockfile is `yarn.lock` |

### Clone and run

```bash
git clone https://github.com/BenRydal/moment-2-moment.git
cd moment-2-moment
yarn install
yarn dev
```

The dev server runs at **http://localhost:5173**.

### Available scripts

| Command | What it does |
|---------|--------------|
| `yarn dev` | Start the Vite dev server with HMR |
| `yarn build` | Produce the static site in `build/` |
| `yarn preview` | Serve the built site locally (simulates production) |
| `yarn check` | Run `svelte-kit sync` then `svelte-check` (TypeScript + Svelte diagnostics) |
| `yarn check:watch` | Same as above, in watch mode |

There is no test runner or linter configured — `yarn check` is the only static-analysis gate.

---

## Project structure

```
moment-2-moment/
├── .github/workflows/   # GitHub Actions: deploy to Pages on push to main
├── src/
│   ├── app.css          # global styles + Tailwind v4 @theme tokens
│   ├── app.html         # HTML shell (meta tags, font preloads)
│   ├── lib/
│   │   ├── components/  # Svelte components (layout, ui, page-specific)
│   │   ├── data/        # plain-TS content modules (musicians, team, etc.)
│   │   └── utils/       # colors, inview action, helpers
│   └── routes/          # SvelteKit file-based routes
├── static/              # static assets, served from the site root
├── svelte.config.js     # paths.base, adapter config
└── vite.config.ts       # Vite + Tailwind plugin wiring
```

### Content lives in `src/lib/data/`

There is no CMS. All content is plain TypeScript:

- **`musicians.ts`** — the ensemble, with typed `slug` fields used by `/musicians/[slug]/`
- **`performances.ts`** — concert recordings (YouTube)
- **`team.ts`** — research team for the About page
- **`analysis.ts`** — the six analysis methods. Each has a `color: ColorTint` that ties it to the design system
- **`navigation.ts`** — single source of truth for the global nav

Per-topic static assets live under `static/<topic>/` (e.g. `static/musicians/hamid.jpg`).

> **Adding a new entry** — update the corresponding data file *and* make sure an index page links to it. Prerendering runs in `strict` mode, so any orphan route fails the build.

### Design system

Tailwind v4 is configured **entirely via `@theme` in `src/app.css`** — there is no `tailwind.config.js`. Custom palette tokens (`--color-brass`, `--color-indigo`, `--color-rust`, `--color-sage`, `--color-mist`, `--color-ink`, `--color-paper`) become utility classes like `bg-brass`, `text-indigo`, `border-l-rust`.

`src/lib/utils/colors.ts` defines the `ColorTint` union and four maps (`tintBg`, `tintText`, `tintDot`, `tintBorder`) that translate a tint into a class string. **When introducing a new color, update both `app.css` and all four maps.**

### Scroll-reveal pattern

The `inview` action in `src/lib/utils/inview.ts` shares `IntersectionObserver` instances keyed by threshold. Add `class="reveal"` (or `reveal-stagger` on a parent) plus `use:inview` to any element; the action toggles `.visible` once on intersection and then unobserves. CSS for `.reveal` and the staggered `:nth-child` delays lives in `app.css`.

---

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which:

1. Installs deps with `yarn install --frozen-lockfile`
2. Runs `yarn build`
3. Uploads `build/` as a Pages artifact
4. Publishes to GitHub Pages

### Hosting configuration

The site is configured for **project-page hosting** at `https://benrydal.github.io/moment-2-moment/`. `svelte.config.js` sets:

```js
kit.paths.base = '/moment-2-moment'   // in production only
```

Internal links and `static/` asset references throughout the code use `base` from `$app/paths` to handle this prefix. **If you rename the repo or move to a custom domain / user page**, update `paths.base` to match (or set it to `''` for root-served deployments).

### Required GitHub repo settings

Under **Settings → Pages**:

- **Source:** GitHub Actions (not "Deploy from a branch")

That's it — the workflow handles the rest.

---

## License

[MIT](./LICENSE) © 2026 Edwin Zhao
