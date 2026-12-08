# Design System

This is a working description of the portfolio's current visual language. It is not a proposal. Preserve the existing character unless the owner explicitly asks for a redesign.

---

## 1. Visual direction

The portfolio is an **editorial, expressive, asymmetric** experience built from a paper-and-ink palette.

Key characteristics:

- Warm off-white paper rather than pure white.
- Near-black ink with a softer charcoal for reading copy.
- Oversized geometric sans-serif headlines, often uppercase and tightly tracked.
- An italic display serif for taglines, quotes and the human voice.
- Faint architectural grids that behave like drawing paper.
- Very thin rules and restrained borders.
- Project media treated as framed evidence, not decorative wallpaper.
- Deliberate blank space and asymmetrical column relationships.
- Motion that supports spatial continuity: pinned work, stacked cards, overlays and reveals.
- Small uppercase metadata used as editorial labels, never as the main reading size.

The design should feel premium and understated. Avoid generic dashboard cards, glassmorphism, loud gradients, rounded SaaS panels, stock icon sets or template-style hero sections.

---

## 2. Typography

### Font families

Loaded from Google Fonts in `index.html`:

- **Inter Tight** — primary sans-serif.
  - Weights loaded: 300, 400, 500, 600, 700, 800; italic 400.
  - Fallbacks: `"Helvetica Neue", Helvetica, Arial, sans-serif`.
- **Instrument Serif** — display/editorial serif.
  - Weights loaded: regular and italic.
  - Fallbacks: Georgia, `"Times New Roman"`, serif.

Defined in `tailwind.config.js` as `font-sans` and `font-serif`.

### Current hierarchy

| Role | Implementation |
| --- | --- |
| Homepage name | `clamp(4.2rem, 16.5vw, 12rem)`, weight 700, uppercase, leading 0.82, tracking -0.045em |
| Homepage serif line | `clamp(1.5rem, 2.7vw, 2.1rem)`, Instrument Serif italic, leading 1.15 |
| Homepage supporting copy | 15px, leading 1.75, muted |
| Featured Work background title | `clamp(4.5rem, 12.5vw, 11rem)`, 700, uppercase, leading 0.78, tracking -0.06em, ~9% ink |
| Featured card title | `clamp(2.15rem, 3.4vw, 3.4rem)`, 600, leading 0.96, tracking -0.045em |
| Featured card tagline | `clamp(1.25rem, 1.8vw, 1.8rem)`, Instrument Serif italic |
| Case-study h1 | `clamp(2.8rem, 7.4vw, 6.6rem)`, 700, uppercase, leading 0.87, tracking -0.05em |
| Case-study hero tagline | `clamp(1.65rem, 2.8vw, 2.45rem)`, Instrument Serif italic, leading 1.18 |
| Case section heading | `clamp(2.15rem, 4.1vw, 3.7rem)`, 600, leading 1.02, tracking -0.04em, max 26ch |
| Case intro / standfirst | `clamp(1.1rem, 1.25vw, 1.2rem)`, leading 1.74, charcoal, left rule, max 68ch |
| Case body prose | `clamp(1.05rem, 1.18vw, 1.125rem)` ≈ 16.8–18px, normal weight, leading 1.8, charcoal, max 68ch |
| Prose emphasis | `strong` is 600 weight and ink rather than a different colour |
| Case metadata labels | 10.5–12px uppercase, tracking 0.13–0.22em, muted |
| Case metadata values | 14.5px, leading 1.65, charcoal |
| Roles / contribution names | `clamp(1.35rem, 1.8vw, 1.7rem)`, 600 |
| Roles bullets | 15px, leading 1.75 |
| Achievements section title | `clamp(2.3rem, 7vw, 5.4rem)`, 700, uppercase, leading 0.86 |
| Achievement event | `clamp(1.8rem, 4.2vw, 3.8rem)`, 700, uppercase, leading 0.94, tracking -0.045em, max 25ch |
| Achievement recognition | 10.5px uppercase pill, border, leading none, noticeable but subordinate |
| Achievement organiser / meta | 12px uppercase, organiser paper/80, meta paper/55 |
| Achievement detail | 15–15.5px, leading 1.75, paper/70 |
| About name | `clamp(2.45rem, 4.2vw, 3.65rem)`, Instrument Serif, leading 0.92 |
| About body | 12.5px mobile / 13.5px desktop, charcoal/80 |
| Contact heading | `clamp(2rem, 4.6vw, 3.6rem)`, 600 |
| Footer / eyebrow metadata | 9–10px uppercase, tracking 0.2–0.26em |

### Hierarchy rules

- The largest element in each achievement row is the **event or competition name**, not the award.
- The case-study reading layer is intentionally larger than the metadata layer; do not shrink body copy back toward 12–14px.
- Uppercase is a label/display treatment. Long body copy stays sentence case.
- Letter spacing becomes tighter as display type grows and wider as metadata becomes smaller.
- Font weight should create contrast: headlines 600–700, reading copy 400, emphasis 600. Avoid thin display weights.

The current case-study scale is deliberate: approximately 17px body, 1.8 line height, 68ch measure. At 1440px the body computes just under 17px; at 390px it is about 16.8px.

---

## 3. Colour

Defined in `tailwind.config.js`:

| Token | Hex | Use |
| --- | --- | --- |
| `paper` | `#FAFAF8` | Main page background, section sheets |
| `ink` | `#0E0E0C` | Headlines, primary black, dark achievement/architecture bands |
| `charcoal` | `#2E2E28` | Reading copy, secondary dark text |
| `muted` | `#6E6E64` | Metadata, labels, quiet captions |
| `line` | `#E3E3DB` | Hairline borders and dividers |

Additional fixed surfaces:

- Card surface: `#FCFCF9`.
- Project media surface: `#0B0B0A`.
- Selection: ink background with paper text.
- Dark bands use `bg-ink text-paper` with paper at 20–85% opacity for hierarchy.
- Body copy should generally use charcoal, not muted. Muted is too light for sustained reading.
- Project media borders/overlays are white or ink at low alpha, never saturated accents.

Avoid introducing bright brand colours. The pink/green in the ASCII lilies are artwork colours, not UI tokens.

---

## 4. Borders, radii and elevation

- Global hairlines: 1px `line` or ink at 10–30% alpha.
- Project cards / About cards: 1px border, **3px radius**.
- Featured Work action buttons: fully rounded pills (`999px`).
- Achievement recognition: outlined pill (`999px`).
- Bubble menu: circular toggle, pill-shaped wordmark and pill-shaped nav links.
- Case-study content blocks and editorial sections are square; avoid introducing rounded panels.
- Shadows are soft, large and low-opacity, used to separate paper sheets and the card deck. They should not read as glossy drop shadows.
- Grid surfaces are 44px on desktop, 32px on mobile, with radial masks so they fade out rather than ending abruptly.

---

## 5. Layout and spacing

### Page shell

- Primary max-width: **1700px**.
- Horizontal padding: 20px mobile, 40px from `md`, 64px from `lg`.
- The BubbleMenu aligns to the same editorial grid on wide screens.
- Body overflow-x is hidden, but layouts should not rely on clipping to hide genuine overflow.

### Homepage

- Hero is `min-height: 100svh`.
- The ASCII bouquet occupies the right half on desktop; on mobile it becomes a top block above the type.
- Hero type is anchored lower-left on desktop.
- The hero remains sticky while the Featured Work sheet rises over it (`.home-reveal`).
- Featured Work is a full-viewport pinned stage.
- About uses a narrower `1240px` container and a scroll-stacked two-card composition.
- Contact is a full-height section with a negative top margin so it slides over the previous sheet.
- Footer is a compact row below the contact sheet.

### Case studies

- Case hero: 12-column grid, content 8 columns, metadata 4 columns, metadata bottom-aligned.
- Standard case section: 12-column grid, label/index 3 columns, content 9 columns.
- Wide case sections (e.g. journey) use full content width with the label above.
- Overview split: 7-column prose + 5-column stats/metadata.
- Sections use 64px vertical padding on mobile, 96px from `md`.
- Achievements band uses 56px mobile / 80px desktop vertical padding.
- Case sections are separated by a top hairline.
- Metadata tables use bottom hairlines and generous 14px vertical padding.
- Media is constrained by its own aspect ratio; portrait media is intentionally large and centered or left-aligned depending on the section.
- Case-study prose measure is 68ch; supporting grids can be wider.

### About

- Two stacked cards: a typographic “About Me” cover and a profile card.
- Profile card splits portrait/content roughly 30/70 on desktop; portrait is full-bleed within its half.
- Portrait uses a multiply blend and directional masks to dissolve into the paper.
- Stack settings are tuned separately for phone and desktop; do not remove the mobile stack.

### Responsive behaviour

Primary breakpoints used across the app:

- `sm` 640px — compact two-column metadata, two-column bullets.
- `md` 768px — desktop hero composition, 12-column case layouts, larger page padding.
- `lg` 1024px — wider page gutters, case side-by-side layouts.
- `899px` / `900px` — Featured Work and BubbleMenu layout transitions.
- `1099px` — Featured Work landscape body narrowing.
- `699px` — Featured Work phone-specific card typography.

Mobile expectations:

- Case body remains approximately 16.8px, with headings around 34px.
- Metadata stacks rather than compressing into unreadable columns.
- Achievement event names remain dominant; recognition moves below the event.
- No horizontal overflow at 390px.
- Featured Work cards become stacked/simplified but keep the four projects and actions.
- Bubble menu becomes a two-column phone grid with the fifth item centered.

---

## 6. Motion and interaction

### Featured Work — protected

Implemented in `FeaturedWork.tsx` with GSAP + ScrollTrigger.

- The section is pinned and scrubbed.
- Timeline end: `window.innerHeight * (cards.length + 0.7)`.
- All cards begin at a shared bottom-right launch point, scaled down and rotated.
- Only the first card is visible initially.
- Each card lands at `x: 0`, `y: 0`, `scale: 1`, `rotation: 0` over 0.95s with `power3.out`.
- Earlier cards recede up-left into a deck using `stackX()` / `stackY()` and slight negative rotation.
- The “FEATURED WORK” title stays behind the cards.
- The deck is responsive and tuned for portrait GitAtlas / landscape / other portrait cards.
- **Do not replace this with a generic carousel, horizontal scroll, grid or third-party slider.**
- **Do not alter the View Case Study buttons or project media framing while adjusting the animation.**

### Homepage reveal

- Hero wrapper is sticky at 100svh.
- Featured Work has a negative-shadow sheet edge and rises above it.
- Contact overlaps the preceding sheet with a large negative margin.
- This creates physical paper layering rather than ordinary section flow.

### Project previews

- Poster shown first.
- Video source attached only on pointer/tap intent.
- Desktop hover plays; leave pauses and rewinds.
- Mobile has an explicit play/pause corner control.
- Reduced-motion users see the poster only.
- Media links open the case study.

### Bubble menu

- React Bits-derived overlay.
- GSAP staggers circular/pill items in with scale/rotation and labels with y/opacity.
- Escape closes; body scroll locks while open.
- Desktop restores rotated pill geometry after GSAP completes.
- Menu is fixed and full-screen.

### About stack

- React Bits-derived `ScrollStack` with custom geometry.
- Cards stick, scale, dim and overlap as the page scrolls.
- Uses window scroll on the homepage.
- Settings are deliberately gentler on mobile.
- Reduced-motion preference disables smoothing/transitions.

### Ascii bouquet

- Canvas draws pink lilies, ruscus and baby's breath into a low-resolution buffer, then renders coloured ASCII glyphs.
- 30 FPS cap; resizes via ResizeObserver.
- Transparent background so glyphs sit on the paper grid.
- This is an original port/adaptation of `chernobayv/asciiFlowers`; preserve the visual result and performance cap.

### Reveals and affordances

- Shared `Reveal` adds `is-visible` once via IntersectionObserver.
- Transitions are one-way and respect reduced motion.
- Scroll cue uses a gentle nudge animation.
- Case links use underlines, arrows and border/shift feedback rather than bright buttons.

---

## 7. Design references

- **React Bits — BubbleMenu**: source structure and GSAP motion vendored into `BubbleMenu.jsx` / `.css`, then restyled to paper/ink and the portfolio grid.
- **React Bits — ScrollStack**: source geometry adapted into `ScrollStack.tsx` / `.css` and skinned as the About cards.
- **ASCII Flowers** by `chernobayv` (<https://github.com/chernobayv/asciiFlowers>): bouquet generation adapted to canvas/ASCII rendering on paper.
- Editorial/Swiss-inspired typographic composition, but implemented bespoke; there is no external portfolio template dependency.

These are vendored/adapted source files, not installed npm packages. Do not add an npm dependency for them without a clear reason.

---

## 8. Non-negotiable constraints

1. Preserve the custom Featured Work stacked-card animation and its current card composition.
2. Preserve the View Case Study buttons and their destination routes.
3. Preserve the four projects, their order and their existing media.
4. Preserve the editorial, expressive, asymmetric direction; do not replace it with a generic portfolio template.
5. Do not modify completed sections merely for stylistic novelty.
6. Do not reintroduce thin, tiny case-study body copy.
7. Keep competition/event names visually dominant over award labels.
8. Do not invent metrics, awards, years, clients or product claims.
9. Do not replace local project media with placeholders, stock footage or generated imagery.
10. Keep the site static and dependency-light unless the owner explicitly requests a backend or integration.
