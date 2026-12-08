# Progress

**Snapshot date:** 8 December 2026  
**Current state:** working local source, production build passing, handoff documentation being committed to the new GitHub repository.

This is a truthful status file. Do not mark an item complete merely because it was attempted; the current repository is the source of truth.

---

## 1. Fully implemented and working

### Application shell

- React 18 + TypeScript + Vite foundation.
- Strict TypeScript build (`tsc --noEmit`) is clean.
- Hash routing between the homepage and four case-study slugs.
- Unknown case-study slug fallback.
- Scroll-to-top on case-study entry; homepage anchors remain usable.
- Document titles update per project.
- Packaged with `bun.lock`; frozen install is reproducible.
- Static production build passes.

### Navigation

- React Bits-derived BubbleMenu with paper/ink styling.
- Home, Work, About Me, Resume and Contact items.
- GSAP entrance/exit, Escape-to-close, body scroll lock and responsive pill geometry.
- Resume currently falls back to About because no resume asset exists.
- GitHub, LinkedIn and email header actions exist in the legacy `Header.tsx`, but the rendered site uses BubbleMenu and currently exposes those links through the About/Contact/footer/context only where applicable. Do not assume Header is active.

### Homepage

- Editorial hero with animated ASCII lily bouquet.
- Name, serif tagline, supporting copy and two CTA paths.
- Architectural grid and paper surface.
- Sticky hero / rising Featured Work sheet transition.
- Scroll cue with reduced-motion handling.
- About ScrollStack with a typographic cover card and profile card.
- Contact sheet and footer.

### Featured Work

- Four project cards in the required order.
- Custom GSAP pinned, scrubbed stacked-card animation.
- Card media uses local posters/videos and opens the corresponding case study.
- Landscape, portrait and GitAtlas-specific card compositions.
- Project metadata, tags, summaries, live/source links and View case study action.
- Responsive card typography and layout.
- Reduced-motion handling for card `will-change`.

**Protected:** this section's animation and card framing must be preserved.

### Case studies

All four case studies are implemented:

- AeroTrace A(Q)I
- GitAtlas
- Emotional Weather Chat
- GauSetu

Each includes:

- Case-study hero and metadata.
- Local poster/video media.
- Event-first Achievements band.
- Numbered editorial sections.
- Prose, contribution roles, metrics and media.
- Project links where available.
- Previous/next case navigation.
- Responsive mobile layout.

### Case-study readability pass

Completed in the final development pass:

- Shared body prose enlarged to `clamp(1.05rem, 1.18vw, 1.125rem)`; approximately 17px desktop and 16.8px mobile.
- Body line-height raised to 1.8.
- Reading measure constrained to 68ch.
- Primary reading copy moved from muted to charcoal; emphasis is 600 weight and ink.
- Section headings enlarged to `clamp(2.15rem, 4.1vw, 3.7rem)`.
- Section intros/standfirsts raised to `clamp(1.1rem, 1.25vw, 1.2rem)` with a left rule and more vertical rhythm.
- Section padding increased to 64px mobile / 96px desktop.
- Case hero metadata and tagline enlarged.
- Local stat numbers, stage headings, capability titles, pipeline steps, time-screen details, journey cards, roles and future lists enlarged and reweighted.
- Two long paragraphs split at sentence boundaries without changing wording (GitAtlas overview and Weather evaluation).
- Selective `<strong>` emphasis added to key findings.
- Case metadata remains secondary but readable at 10.5–14.5px.
- Desktop and mobile checks found no horizontal overflow.

### Achievements hierarchy pass

Completed in the final development pass:

- Achievement type now separates `event`, `organiser`, `recognition`, `detail`, `meta` and optional `year`.
- Event/competition name is the dominant element at `clamp(1.8rem, 4.2vw, 3.8rem)`, uppercase.
- Organiser/meta row is 12px; organiser is paper/80, metadata paper/55.
- Recognition is a 10.5px outlined supporting pill.
- Detail is 15–15.5px.
- Applied to all four case-study data arrays.
- **Google Cloud Code for Community** now dominates **Top 10 Finalist**.
- **IIT Kharagpur Composit Ideathon** now dominates **Third Prize**, with IIT Kharagpur visible as organiser.
- No years were invented; the case-study data currently has none.
- All original recognitions and factual details remain represented.

### Responsive behaviour

Verified in the browser at 1440×900 and 390×844:

- No horizontal overflow on the four case-study routes.
- Case prose computes at ~17px desktop and ~16.8px mobile.
- Case section headings compute at ~59px desktop and ~34px mobile.
- Achievement events compute at ~60.5px desktop and ~28.8px mobile.
- Mobile achievements stack event, recognition, organiser/meta and detail vertically.

Older verification also covered the homepage, Featured Work cards, About stack and navigation; those areas were not redesigned as part of the final handoff.

### Documentation

- `README.md`
- `PROJECT_CONTEXT.md`
- `DESIGN_SYSTEM.md`
- `CONTENT_REFERENCE.md`
- `PROGRESS.md`
- `NEXT_STEPS.md`
- `CHANGELOG.md`
- `.gitignore`

---

## 2. Recently modified

The most recent source changes were:

1. `src/components/caseStudies/parts.tsx`
   - Shared case-study type scale and rhythm.
   - New achievement schema and event-first layout.
2. `src/components/CaseStudy.tsx`
   - Larger hero tagline, category chips, metadata and back-link sizing.
   - `.case-study` class on the main region.
3. `src/components/caseStudies/aerotrace.tsx`
   - New achievement fields.
   - Larger stats, stage and future typography.
   - Key learning emphasis.
4. `src/components/caseStudies/gitatlas.tsx`
   - New achievement fields.
   - Larger capability/pipeline/stack/roadmap type.
   - Paragraph split and key learning emphasis.
5. `src/components/caseStudies/weather.tsx`
   - New achievement fields.
   - Larger hero quote, status rows, time-screen and atmosphere type.
   - Evaluation paragraph split and emphasis.
6. `src/components/caseStudies/gausetu.tsx`
   - New achievement fields.
   - Larger hero quote, prototype rows, journey cards and team type.
   - Key learning emphasis.
7. Handoff docs added; no portfolio layout changes.

---

## 3. Finalised sections

Treat these as completed unless the owner explicitly asks for a change:

- Homepage hero.
- Bubble navigation.
- Featured Work animation and cards.
- Project media loading behaviour.
- Four case-study routes and their media.
- Case-study body hierarchy.
- Achievements hierarchy.
- About ScrollStack/profile card.
- Contact and footer.
- Responsive case-study baselines.
- Handoff documentation.

---

## 4. Verified commands

Run from the project root:

```bash
bun install --frozen-lockfile
```

Result: `Checked 134 installs across 181 packages (no changes)`, exit 0.

```bash
bun run build
```

Result: TypeScript passed and Vite produced a production build, exit 0.

Known successful build artifacts during this pass included:

- CSS: `dist/assets/index-Ckkix3IK.css`
- JS: `dist/assets/index-DSkHKDkW.js`

Hashed filenames will change after future source edits.

---

## 5. Known limitations and incomplete items

These are real current-state observations, not speculative wishes:

1. **No resume file.** `LINKS.resume` is `"#"`; the UI intentionally falls back to `#about`. A real PDF/URL is pending.
2. **Legacy header code.** `src/components/Header.tsx`, `src/components/icons.tsx` and `src/lib/usePinLastScreen.ts` remain in the source but are not part of the rendered shell. They can be removed only after confirming no future intent.
3. **No automated tests or lint script.** Verification is TypeScript/build plus manual browser checks.
4. **No deployment configuration.** The project is a static SPA but no hosting provider config or CI workflow is committed.
5. **No years in case-study achievements.** Do not infer them. The homepage recognition block has 2026 labels for IIT Kharagpur and ISSD.
6. **IIT spelling inconsistency.** Event heading uses “Composit”; detail uses “Composite”. This is the intentional current state, documented for the owner to resolve.
7. **Unused temporary download.** `public/videos/git-atlas.mp4.tmp` exists locally and is ignored; the real `git-atlas.mp4` is tracked.
8. **Large repository assets.** The same recordings exist in `Project videos/` and `public/videos/`, and QA screenshots live at the root. This is intentional preservation of source material, but it makes the repository large.
9. **External fonts.** Google Fonts is a network dependency; fallbacks are defined.
10. **Completed sections are not to be redesigned.** The latest typography work is deliberate; do not “simplify” it back to small text.

---

## 6. What is not implemented

- Backend, database, CMS, authentication or form submission.
- Analytics.
- Resume download.
- Live project data.
- Automated tests, accessibility audit or performance budget.
- Deployment pipeline.
- A dark-mode switch.
- Additional projects or routes beyond the four case studies.

Do not add these merely because they are common portfolio features. They are outside the current handoff scope.
