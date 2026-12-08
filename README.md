# Priya Manna — Portfolio

An editorial, single-page portfolio and four long-form project case studies. Built with React, TypeScript, Vite, Tailwind CSS and GSAP.

## Run locally

```bash
bun install --frozen-lockfile
bun run dev
```

Development server: <http://127.0.0.1:5173>

Production check:

```bash
bun run build
bun run preview
```

`bun run build` runs `tsc --noEmit` first, then Vite.

## Handoff documents

- [PROJECT_CONTEXT.md](./PROJECT_CONTEXT.md) — purpose, architecture, components, projects, routes and integrations.
- [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) — typography, colour, spacing, layout and animation rules.
- [CONTENT_REFERENCE.md](./CONTENT_REFERENCE.md) — approved copy, project facts, achievements and links.
- [PROGRESS.md](./PROGRESS.md) — completed work, recent changes, verification and known gaps.
- [NEXT_STEPS.md](./NEXT_STEPS.md) — remaining work, exact requirements and constraints.
- [CHANGELOG.md](./CHANGELOG.md) — significant implementation changes.

## Important constraints

- Do not replace the custom scroll-driven Featured Work card stack with another carousel or grid.
- Do not change the View Case Study buttons or project media.
- Preserve the existing paper/ink editorial direction and asymmetric layouts.
- Case-study copy is factual; do not invent metrics, awards, years or features.
- There is no backend, database or application API. All content is local source data.

## Repository

<https://github.com/priyamanna13/Portfolio>
