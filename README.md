# tcampayne.github.io

Source for [Tristen Campayne's portfolio](https://tcampayne.github.io/): case studies in data science, product and applied AI.

Built with [Astro](https://astro.build) as a static site: no client-side framework, no tracking, no backend.

## Develop

```bash
npm ci
npm run dev        # local dev server
npm run verify     # type check, production build, browser tests (axe accessibility, links, layout)
```

Requires Node 22 (see `.nvmrc`). Browser tests use Playwright; locally they run on the installed Google Chrome.

## Structure

- `src/data/`: site identity, project list and the verified Promotion figures used by charts and tables
- `src/components/`: charts are SVG built at compile time, each with a data-table fallback
- `src/pages/projects/`: one page per case study
- `scripts/og.mjs`: renders social preview images

## Deploy

Deployment to GitHub Pages is **manual** (`deploy` workflow, `workflow_dispatch`). CI only builds and tests.

Content and code © Tristen Campayne. Project figures are documented in each case study and its repository.
