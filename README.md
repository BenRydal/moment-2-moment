# Moment 2 Moment

[![Deploy to GitHub Pages](https://github.com/BenRydal/moment-2-moment/actions/workflows/deploy.yml/badge.svg)](https://github.com/BenRydal/moment-2-moment/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Live site](https://img.shields.io/badge/site-benrydal.github.io%2Fmoment--2--moment-black)](https://benrydal.github.io/moment-2-moment/)

Companion website for *Moment 2 Moment* — a research project reimagining teaching and learning through music, improvisation, and ensemble performance. Funded by the Spencer Foundation.

**Live site:** https://benrydal.github.io/moment-2-moment/

---

## Stack

A statically-prerendered SvelteKit site — no backend, no database, no CMS. Built with **SvelteKit 2**, **Svelte 5** (runes), **Tailwind v4**, and **TypeScript** (strict). Deployed to GitHub Pages on every push to `main`.

---

## Getting started

You'll need **Node 20+** and **Yarn Classic** (`npm install -g yarn`).

```bash
git clone https://github.com/BenRydal/moment-2-moment.git
cd moment-2-moment
yarn install
yarn dev
```

The dev server runs at **http://localhost:5173**.

### Scripts

- `yarn dev` — start the dev server
- `yarn build` — build the static site to `build/`
- `yarn preview` — preview the built site
- `yarn check` — TypeScript + Svelte diagnostics (the only static-analysis gate)

---

## Project structure

```
src/
├── app.css         # global styles + Tailwind @theme tokens
├── lib/
│   ├── components/ # Svelte components
│   ├── data/       # content (musicians, performances, team, analysis, nav)
│   └── utils/      # colors, inview action, helpers
└── routes/         # SvelteKit file-based routes
static/             # static assets, served from the site root
```

All content lives in `src/lib/data/` as plain TypeScript — there is no CMS. To add a musician, performance, or analysis method, edit the matching data file and make sure an index page links to it (prerendering runs in strict mode, so orphan routes fail the build).

---

## Deployment

Pushes to `main` trigger `.github/workflows/deploy.yml`, which builds the site and publishes `build/` to GitHub Pages.

The site is hosted at a project-page path, so `svelte.config.js` sets `kit.paths.base = '/moment-2-moment'` in production. If you rename the repo or move to a custom domain, update `paths.base` to match (or set it to `''` for root-served deployments).

In **Settings → Pages**, source must be set to **GitHub Actions**.

---

## License

[MIT](./LICENSE) © 2026
