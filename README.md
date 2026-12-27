# Rastko Andonov — Personal Website

An editorial-style personal portfolio and writing site built with **Astro**, focusing on zero-JS server rendering where possible, performance, clean typography, and minimal third-party dependencies.

## Highlights

- **Interactive Hero (`src/pages/index.astro`):** Firefly canvas with pointer attraction, click bursts, pause/play state, and a 3D-projected `WireframePortrait.astro` rig with `AbortController` teardown and `prefers-reduced-motion` support.
- **Content Collections (`src/content.config.ts`):** Schema-backed `portfolio` (`src/portfolio/`) and `blog` (`src/blog/`) collections using `astro:content` and `glob` loaders, with production draft filtering (`import.meta.env.PROD`).
- **Editorial Design System:** Vanilla CSS organized into `reset`, `tokens`, `base`, `components`, and `utilities` cascade layers, fluid spacing/type tokens, `--surface-2` cards, and hairline dividers.
- **Footer Easter Egg (`src/components/Footer.astro`):** Home-page beaver runner sprite triggered once via `IntersectionObserver`, using container-query travel (`100cqw`), `steps(6)` frame animation, and `prefers-reduced-motion` cleanup.

## Project Structure

```text
├── astro.config.mjs
└── src/
    ├── assets/
    ├── blog/
    ├── components/
    │   ├── Header.astro
    │   ├── Footer.astro
    │   └── WireframePortrait.astro
    ├── data/
    │   └── navigation.ts
    ├── layouts/
    │   ├── Layout.astro
    │   ├── PostLayout.astro
    │   └── ProjectLayout.astro
    ├── pages/
    │   ├── blog/
    │   ├── portfolio/
    │   └── index.astro
    ├── portfolio/
    ├── styles/
    │   └── global.css
    └── content.config.ts
```

## Running Locally

If you want to inspect the animations, test view transitions, or verify a build locally:

```bash
npm install
npm run dev
npm run build
```

## License & Reuse

The source code is open for reference and reuse under the repository license. Personal writing, project entries, and biographical details in `src/blog/` and `src/portfolio/` belong to Rastko Andonov and are not intended to be republished as-is.
