# Next Steps

This file is intentionally strict. The previous agent already completed the case-study typography and Achievement hierarchy passes; do not redo them from scratch or regress them. Only the items below are genuinely pending.

---

## 0. Read before changing anything

1. `PROJECT_CONTEXT.md` — architecture and project facts.
2. `DESIGN_SYSTEM.md` — exact visual and motion rules.
3. `CONTENT_REFERENCE.md` — approved copy and factual boundaries.
4. `PROGRESS.md` — current verified state and known gaps.
5. The relevant source file before editing: `parts.tsx`, `CaseStudy.tsx`, and the specific case-study file.

Then run:

```bash
bun install --frozen-lockfile
bun run build
bun run dev
```

---

## 1. Case Study typography — completed baseline, remaining audits

The original brief was:

> The actual Case Study page content is too small and thin. Increase body text size and use more readable font weights; improve heading, subheading and paragraph hierarchy; improve line height, spacing and readability; apply consistently across all case studies. Do not confuse this with the View Case Study button.

**Status: implemented in the current source.** See `PROGRESS.md` and `CHANGELOG.md`.

The current baseline is:

- Shared prologue/body: `src/components/caseStudies/parts.tsx` → `Prose`.
- Shared section headings: `SectionHeading`.
- Shared section rhythm and intro: `CaseSection`.
- Shared contribution cards: `Roles`.
- Case hero: `src/components/CaseStudy.tsx`.
- Page-specific dense modules: the four files in `src/components/caseStudies/`.

Current target values:

- Body prose: `clamp(1.05rem, 1.18vw, 1.125rem)`, line-height 1.8, 68ch, charcoal.
- Section heading: `clamp(2.15rem, 4.1vw, 3.7rem)`.
- Section intro: `clamp(1.1rem, 1.25vw, 1.2rem)`.
- Hero tagline: `clamp(1.65rem, 2.8vw, 2.45rem)`.
- Metadata labels: 10.5–12px; values: 14.5px.

Remaining audit work only:

- [ ] On a future content change, spot-check all four routes at 1440×900 and 390×844.
- [ ] Confirm long case-study paragraphs remain readable at 68ch and do not become overly narrow in a two-column split.
- [ ] Confirm new content does not reintroduce `text-[12px]` or muted primary reading copy.
- [ ] Do not edit the View Case Study buttons or project card media while adjusting case-study text.

If further refinement is requested:

1. Change the shared primitive first, not each page in isolation.
2. Keep the reading layer clearly larger than metadata.
3. Keep body copy at or above roughly 16.8px; do not return to 12–14px.
4. Maintain line-height around 1.75–1.8.
5. Add `<strong>` only around existing key findings; do not rewrite or shorten copy.
6. Split paragraphs only at sentence boundaries.
7. Rebuild and inspect both desktop and phone widths.

---

## 2. Achievements hierarchy — completed baseline, remaining audits

The original brief was:

> Competition names must be more prominent than award labels. Google Cloud Code for Community should dominate over Top 10 Finalist. IIT Kharagpur Composit Ideathon should dominate over Third Prize. Apply the same hierarchy to the remaining achievements.

**Status: implemented across all four case studies.**

Current structure:

- `event` — dominant uppercase heading (`clamp(1.8rem, 4.2vw, 3.8rem)`).
- `organiser` — supporting 12px row, paper/80.
- `recognition` — smaller outlined 10.5px pill.
- `detail` — 15–15.5px supporting line.
- `meta` and `year` — secondary metadata, with year unused at present.

Remaining audit work only:

- [ ] Keep the event name larger and bolder than the recognition pill.
- [ ] Keep IIT Kharagpur prominent inside the event and organiser row.
- [ ] Preserve every existing recognition and description.
- [ ] Do not invent years or rankings.
- [ ] If the owner resolves the Composit/Composite spelling, update the event heading and supporting detail together and record the change.

Do not revert to award-first cards such as “TOP 10 FINALIST” as the dominant headline.

---

## 3. Genuine pending improvements

### P1 — Supply a real resume

**Why:** `LINKS.resume` is `"#"` and the menu falls back to About.

**Implementation requirements:**

1. Obtain an approved resume PDF or external URL from the owner.
2. Place the file under `public/` if it is a local PDF (for example `public/priya-manna-resume.pdf`).
3. Update `LINKS.resume` in `src/site.ts`.
4. Keep the fallback comment/logic or simplify it only after the real link exists.
5. Confirm the menu item opens the file/URL without breaking hash navigation.
6. Do not invent resume content.

### P2 — Decide the fate of legacy unused components

`src/components/Header.tsx`, `src/components/icons.tsx` and `src/lib/usePinLastScreen.ts` are not imported by the rendered application. They are retained for historical context.

Only if the owner confirms they are no longer wanted:

- Remove the unused files.
- Remove imports/types that become unused.
- Run `bun run build`.

Do not remove them as incidental cleanup during another task.

### P3 — Production deployment smoke test

There is no committed deploy configuration. The app is a static Vite SPA using hash routing.

Recommended:

1. `bun run build`.
2. Host `dist/` on the owner's chosen static host.
3. Confirm `/` loads, deep links using `#/work/<slug>` work, fonts load, posters load and videos play on intent.
4. Verify mobile menu, case back links and previous/next pager.
5. Do not add a backend just to deploy.

### P4 — Resolve repository-size strategy (optional)

The repository intentionally includes both source recordings and optimised public copies, plus root QA screenshots. This preserves source material but is large.

If clone/push size becomes a problem:

- Prefer Git LFS or a release asset for the original `Project videos/`.
- Do not delete public media without confirming the owner's intent.
- Never replace real media with generated placeholders.
- Do not commit `*.tmp`.

### P5 — Accessibility and interaction audit (optional)

Focused checks worth doing on a future pass:

- Keyboard focus through BubbleMenu and case links.
- Reduced-motion behaviour for Featured Work, About ScrollStack and Ascii bouquet.
- Video controls on touch devices.
- Small-screen readability and target sizes on project action pills.
- Contrast of muted metadata on paper.

Do not change the visual language merely to satisfy a generic checklist; report genuine issues to the owner first.

### P6 — External-link verification (optional)

Recheck:

- AeroTrace live app.
- AeroTrace GitHub.
- GitAtlas GitHub.
- LinkedIn, GitHub profile and email.
- Resume once supplied.

Do not silently remove a broken link; report it.

---

## 4. Visual issues that still need owner confirmation

These are observations, not authorized changes:

1. **IIT spelling:** “Composit” vs “Composite”. The current UI deliberately uses the requested Composit in the heading and preserves the existing detail spelling.
2. **Root source material:** the repo includes large original videos and QA screenshots alongside public assets. This is intentional preservation, not a runtime bug.
3. **Unused temp video:** `public/videos/git-atlas.mp4.tmp` is ignored. Do not ship it.
4. **Resume gap:** the menu fallback to About is intentional until a resume exists.
5. **No case-study years:** preserve the absence unless the owner supplies verified dates.
6. **Mobile screenshots from the final pass** show a browser-panel white gutter in some captures; DOM checks reported no horizontal overflow, so do not “fix” the app based on that screenshot artifact alone.

---

## 5. Hard constraints

- Do not redesign the portfolio.
- Do not replace the custom Featured Work GSAP stack with a generic carousel, grid or template.
- Do not change the View Case Study buttons.
- Do not touch completed sections unless explicitly instructed.
- Do not replace project media with placeholders.
- Do not invent achievements, years, metrics or capabilities.
- Do not add secrets or `.env` values; none are required.
- Keep local runtime URLs on `127.0.0.1`.
- Preserve the existing folder structure and asset paths.
- Keep the app static unless a real product requirement demands otherwise.

---

## 6. Suggested first tasks for the next agent

1. Read the five handoff documents.
2. Run the frozen install and build.
3. Open the four hash routes and spot-check desktop/mobile.
4. Ask the owner only for genuine missing information: the resume asset and the canonical IIT spelling.
5. Do not start a visual redesign in response to the handoff itself. This task was preservation, not redesign.
