# Changelog

All notable implementation changes known at handoff. The project had no Git history before the handoff commit, so earlier changes are grouped as reconstructed milestones rather than individual commit hashes.

## 8 December 2026 — Handoff baseline

### Added

- Complete Git repository for the previously local project.
- `README.md` with install/run/build instructions and a guide to the handoff docs.
- `PROJECT_CONTEXT.md` with vision, architecture, components, projects, routes and integrations.
- `DESIGN_SYSTEM.md` with the exact palette, type scale, layout, motion and protected behaviours.
- `CONTENT_REFERENCE.md` with approved copy, project facts, achievements and links.
- `PROGRESS.md` with completed work, verification and known limitations.
- `NEXT_STEPS.md` with genuine pending work and hard constraints.
- `CHANGELOG.md` (this file).
- `.gitignore` for generated dependencies/build output, agent metadata, env files and temporary videos.

### Preserved

- All source components, case studies, fonts setup, package manifest and `bun.lock`.
- All actual poster images and MP4 recordings.
- Original source media in `Project videos/` and root QA/source images.
- Existing layout, design language, project content and external links.

### Verified

- `bun install --frozen-lockfile` — no changes, exit 0.
- `bun run build` — TypeScript and Vite production build, exit 0.
- Four case-study routes checked at desktop and mobile widths with no horizontal overflow.

---

## Latest development — Case-study readability and achievements hierarchy

### Case-study typography

- Raised shared body prose to approximately 17px desktop / 16.8px mobile with 1.8 line-height and a 68ch measure.
- Moved primary prose from muted to charcoal and added 600-weight ink emphasis for key findings.
- Increased section headings, standfirsts, section spacing and case-study hero tagline/metadata.
- Enlarged local stats, evolution stages, capability grids, pipeline steps, weather response cards, journey cards, roles, future lists and contribution copy.
- Added stronger hierarchy between headings, subheadings, prose and metadata across all four case studies.
- Split two long paragraphs at sentence boundaries without removing or rewriting copy (GitAtlas overview and Weather evaluation).
- Verified at 1440×900 and 390×844; no horizontal overflow.

**Status:** complete.

### Achievements hierarchy

- Replaced the old `{ label, detail }` achievement shape with `{ event, organiser, recognition, detail, meta, year }`.
- Rebuilt the achievement card so the competition/event name is the dominant heading.
- Moved award recognition into a smaller outlined supporting pill.
- Added a separate institution/organiser and metadata row.
- Migrated all four case studies to the new schema.
- Google Cloud Code for Community now dominates Top 10 Finalist.
- IIT Kharagpur Composit Ideathon now dominates Third Prize, with IIT Kharagpur clearly visible.
- Preserved all recognitions, descriptions and existing facts; no years were invented.

**Status:** complete.

---

## Earlier milestones reconstructed from the current source

### Foundation and visual language

- React, TypeScript, Vite and Tailwind foundation.
- Paper/ink palette, Inter Tight + Instrument Serif typography, architectural grid and editorial page shell.
- Hash-based navigation and case-study routing.
- Responsive layout conventions.

### Homepage and navigation

- Animated ASCII lily hero.
- BubbleMenu navigation adapted from React Bits and restyled to the portfolio.
- Hero CTAs, scroll cue and reveal transitions.
- Sticky hero-to-Featured-Work sheet transition.
- About ScrollStack/profile card; Contact sheet and footer.

### Featured Work

- Four-project data registry and local media.
- Custom pinned GSAP ScrollTrigger deck with card landing/receding choreography.
- Landscape, portrait and GitAtlas-specific card treatments.
- Poster-first video previews with hover/tap intent and reduced-motion handling.
- Project card actions and case-study routes.

### Case studies

- AeroTrace A(Q)I — four-stage competition evolution, architecture and future direction.
- GitAtlas — capabilities, multi-agent pipeline, technology stack, contributions and roadmap.
- Emotional Weather Chat — client interaction concept, implemented status and atmospheric concept layers.
- GauSetu — early-stage dairy concept, Figma prototype, three presentations and discontinuation learnings.
- Shared case-study primitives, media captions, status tags, role cards, achievements and previous/next pager.
- Responsive mobile behaviour and local media.

### Content and factual guardrails

- Competition participation and recognition recorded without invented years or metrics.
- GitAtlas limitations documented (drafting exists; GitHub PR creation does not).
- Weather atmospheric visuals distinguished from implemented behaviour and clinical claims.
- GauSetu described as discontinued and never launched.
- AeroTrace future work labelled as future work.

---

## Current status summary

| Area | Status |
| --- | --- |
| Homepage | Complete |
| Featured Work animation | Complete, protected |
| Bubble navigation | Complete |
| About / Contact / Footer | Complete |
| Four case studies | Complete |
| Case-study readability | Complete |
| Achievements hierarchy | Complete |
| Responsive case-study baseline | Verified |
| Production build | Passing |
| Resume asset | Pending owner input |
| Deployment configuration | Not included |
| Automated tests/lint | Not present |
| Legacy Header/usePinLastScreen | Retained but unused |
