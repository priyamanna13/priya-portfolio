# Project Context

**Handoff date:** 8 December 2026  
**Repository:** <https://github.com/priyamanna13/Portfolio>  
**Owner:** Priya Manna  
**Local project name:** `priya-manna-portfolio`

This document is the orientation layer for a new coding agent. It describes the actual implementation in this repository, not an aspirational redesign.

---

## 1. Purpose and vision

This is Priya Manna's personal portfolio: a creative-technologist and computer-engineering student working across AI, software development, product design, frontend development and interactive experiences.

The portfolio has two connected layers:

1. A homepage that introduces Priya, establishes the editorial visual direction and presents four featured projects in a custom scroll-driven card deck.
2. Four long-form case studies that open from the featured project cards and explain each project's context, contribution, technical decisions, outcomes and limits.

The visual ambition is a designed editorial document rather than a generic developer template: paper-like surfaces, oversized sans-serif headlines, an italic serif voice, faint architectural grids, asymmetric composition, restrained motion and high-contrast project media.

The content ambition is factual restraint. The project copy distinguishes implemented behaviour from concepts and future plans. It does not invent usage metrics, commercial outcomes, awards or product claims.

---

## 2. Current stack

| Concern | Implementation |
| --- | --- |
| UI framework | React 18.3.1 |
| Language | TypeScript 5.6 with strict mode |
| Build tool | Vite 5.4 |
| Styling | Tailwind CSS 3.4 plus project CSS files |
| Animation | GSAP 3.15.1 with ScrollTrigger |
| Routing | Custom hash router in `src/lib/router.ts` |
| Package manager / lockfile | Bun 1.4.2, `bun.lock` |
| Deployment model | Static SPA build; no server runtime |
| Backend / database | None |
| Authentication | None |
| Environment variables | None currently required |

The only external runtime request is the Google Fonts stylesheet in `index.html`. All project media is local under `public/`.

### Commands

```bash
bun install --frozen-lockfile
bun run dev       # Vite on 127.0.0.1:5173
bun run build     # tsc --noEmit && vite build
bun run preview   # Vite preview on 127.0.0.1
```

There is no lint script and no automated test suite.

---

## 3. Architecture

### Entry points

- `index.html` loads the Inter Tight and Instrument Serif fonts from Google Fonts and mounts `/src/main.tsx`.
- `src/main.tsx` renders `App` in React Strict Mode and imports global CSS.
- `src/App.tsx` is the composition root. It chooses the homepage or a case study from the hash route.

### Routing

The router is intentionally tiny:

- `#/work/<slug>` → case study.
- Every other hash → homepage.
- Recognised case-study slugs are `aerotrace`, `gitatlas`, `emotional-weather-chat` and `gausetu`.
- The case-study route scrolls to the top on entry. Homepage anchors (`#top`, `#work`, `#about`, `#contact`) continue to work.
- A missing or unknown case-study slug renders the “This case study doesn’t exist.” fallback with a link back to Featured Work.

### Data flow

There is no remote CMS or API. Project data lives in TypeScript:

- `src/projects.ts` defines project cards, order, tags, summaries, media paths and outbound links.
- `src/components/caseStudies/*.tsx` defines each case study's hero metadata, achievements, custom hero and body sections.
- `src/site.ts` defines nav labels and owner links.
- Homepage About copy and recognition data live inside `src/components/Sections.tsx`.

Reusable case-study primitives live in `src/components/caseStudies/parts.tsx`. They own the current editorial type scale, section rhythm and the achievements hierarchy.

### Styling

- Tailwind utilities are used for most layout and typography.
- `src/index.css` owns the global palette, grids, sticky/reveal behaviour, About card skin and reduced-motion overrides.
- `src/components/FeaturedWork.css` owns the card-deck geometry and card composition.
- `src/components/BubbleMenu.css` owns the React Bits menu plus portfolio integration overrides.
- `src/components/ScrollStack.css` owns the React Bits stack geometry.
- Theme tokens are declared in `tailwind.config.js`.

### Media loading

`src/components/ProjectVideo.tsx` deliberately uses a poster-first pattern:

- No video source is attached initially (`preload="none"`, `data-src`).
- Source is attached on pointer/tap intent.
- Videos are muted, looping and inline.
- On pointer leave they pause and rewind.
- Reduced-motion visitors see posters only.
- The preview itself links to the corresponding case study.

---

## 4. Major components and files

| File | Responsibility |
| --- | --- |
| `src/App.tsx` | Global shell, route switch, menu, homepage sections |
| `src/components/BubbleMenu.jsx` | GSAP bubble navigation overlay, adopted from React Bits |
| `src/components/Hero.tsx` | Homepage hero: portrait canvas, name, thesis, CTAs |
| `src/components/AsciiFlowers.tsx` | Animated ASCII lily bouquet drawn on an offscreen canvas |
| `src/components/FeaturedWork.tsx` | Custom pinned scroll-driven deck of four project cards |
| `src/components/FeaturedWork.css` | Deck/card geometry, landscape/portrait/GitAtlas variants |
| `src/components/ProjectVideo.tsx` | Poster-first video preview and case-study link |
| `src/components/Sections.tsx` | About ScrollStack, profile card, contact and footer |
| `src/components/ScrollStack.tsx` | React Bits-style scroll stack used by About |
| `src/components/CaseStudy.tsx` | Case-study shell, hero, achievement band, links and pager |
| `src/components/caseStudies/parts.tsx` | Shared Prose, SectionHeading, CaseSection, Roles, media and Achievements |
| `src/components/caseStudies/aerotrace.tsx` | AeroTrace case copy and content |
| `src/components/caseStudies/gitatlas.tsx` | GitAtlas case copy and content |
| `src/components/caseStudies/weather.tsx` | Emotional Weather Chat case copy and content |
| `src/components/caseStudies/gausetu.tsx` | GauSetu case copy and content |
| `src/projects.ts` | Project registry, case order, links and helper functions |
| `src/site.ts` | Navigation items and owner contact links |
| `src/lib/router.ts` | Hash route parsing and entry scrolling |
| `src/lib/useInView.ts` | One-way IntersectionObserver reveal |
| `src/lib/useMediaQuery.ts` | Responsive media-query hook |
| `src/lib/usePinLastScreen.ts` | Legacy visual pin helper; not currently imported |
| `src/components/Header.tsx` | Legacy full header/menu; not currently rendered |
| `src/components/icons.tsx` | Inline SVG icons used by the legacy Header |
| `src/components/BubbleMenu.d.ts` | Type declarations for the JS bubble menu |
| `src/components/ScrollStack.css` | Scroll stack base geometry |

### Important component relationships

- `App` uses `BubbleMenu`, **not** `Header`. `Header.tsx` is dead/legacy code retained in source.
- `Hero` uses `AsciiFlowers`.
- `FeaturedWork` maps `PROJECTS` to `ProjectCard`, and each card embeds `ProjectVideo`.
- `CaseStudy` picks content from a local `CONTENT` map and renders shared `Achievements` immediately after the hero.
- Each case-study body is composed from shared `CaseSection`/`Prose` primitives plus page-specific media and grids.

---

## 5. The four featured projects

### 01 — AeroTrace A(Q)I

**Type:** Urban air-quality intelligence platform.  
**Role:** Product design and frontend development, including geographic UX.  
**Team:** Priya Manna, Adarsh Maurya, Anish Maurya.

AeroTrace connects air-quality readings from monitoring stations with geographic and environmental context so a reading can be investigated rather than merely displayed. The interface combines live readings, affected areas, wind direction and source investigation in one map-led view, with plain-language pollution descriptions and actionable insights.

The product evolved through four competition settings:

1. ET Hackathon: Pune-level prototype, four monitoring stations, map-first reading, no AI layer.
2. Google Cloud Code for Community: seven Indian cities, 28 verified physical CAAQMS stations, AI layer and expanded capabilities.
3. Seva First Innovation Challenge: virtual jury presentation.
4. PMJIT / National Green Earth Challenge: semifinalist in Sustainable Habitat – Air (Vayu).

**Links:** [Live app](https://aerotrace-a-q-i.vercel.app/) · [GitHub](https://github.com/priyamanna13/AeroTrace-A-Q-I)

### 02 — GitAtlas

**Type:** Agentic AI repository-intelligence workspace.  
**Role:** Product ideation and frontend development.  
**Team:** Priya Manna, Ashish Maurya, Adarsh Maurya.

GitAtlas accepts a GitHub repository URL and runs a structured multi-agent workflow over the codebase: repository retrieval, perception, primary reasoning, independent validation and analysis fusion, followed by actions such as documentation and pull-request drafting. Its nine stated capabilities are repository analysis, dependency insights, important-file discovery, automated documentation, security/complexity assessment, context-aware repository chat, AI-assisted pull-request generation, repository comparison and AI engineering recommendations.

Groq/Llama handles primary reasoning. Microsoft Azure AI Foundry with Phi-4-mini-reasoning validates findings. A fusion engine merges the outputs. Progress is streamed to the dashboard over SSE.

The project was not pursued further after market evaluation because many individual capabilities already existed in established tools and the team did not have a sufficiently differentiated proposition. The roadmap items are explicitly not shipped.

**Link:** [GitHub](https://github.com/priyamanna13/GitAtlas-Hackathon)

### 03 — Emotional Weather Chat

**Type:** Client conversational-interaction prototype for Next Archers.  
**Role:** UI/UX and frontend development.

The interface responds to two inputs at once: time of day and the emotional tone of the conversation. Time-based screens give the same chat a different visual context across morning, afternoon and other hours. Emotional cues move the surrounding atmosphere toward rain/storm for heavier messages and brighter weather for lighter ones. Atmospheric scenes are a visual concept around the implemented behaviour, not separate product claims or clinical emotion recognition.

**Links:** None in project data.

### 04 — GauSetu

**Type:** Early-stage dairy business concept and Figma product prototype.  
**Role:** UI/UX design and business pitching.  
**Team:** Raj Mane, Adarsh Maurya, Anish Maurya, Priya Manna.

GauSetu proposed a breed-specific dairy range — milk, cheese and other products — connecting consumers with farmers and emphasising quality, farmer collaboration and cattle welfare. The work was a proposed model and designed prototype, never an operating dairy business.

It was presented at a Designathon, World Youth Skills Day and a government-backed competition. Feedback exposed difficulty entering a competitive dairy market without sufficient differentiation, and the team discontinued the concept. No award or ranking was received.

**Links:** None in project data.

---

## 6. Important technical and design decisions

1. **Hash routing instead of a router dependency.** It keeps the existing in-page anchor navigation intact and avoids deployment rewrite rules.
2. **Local typed content instead of a CMS.** It keeps the portfolio static, fast and easy to audit.
3. **Poster-first project media.** The page avoids downloading large videos until a visitor shows intent.
4. **Pinned GSAP deck for Featured Work.** The section intentionally holds the viewport while cards land and earlier cards recede into a stack. This is one of the most fragile parts of the interface and must not be replaced casually.
5. **Asymmetric editorial layout.** Case studies use a narrow index/label column and a wider reading column, with local breakout grids for diagrams, roles and media.
6. **Shared case-study primitives.** Typography and rhythm are centralised in `parts.tsx` so all four case studies move together.
7. **Achievement hierarchy is event-first.** Competition/event names dominate; organiser, recognition and metadata are progressively quieter.
8. **Factual boundaries are explicit.** GitAtlas says “planned, not shipped”; Weather distinguishes implemented behaviour from atmospheric concepts; GauSetu says it was discontinued; AeroTrace labels future work as future work.
9. **Accessibility-aware motion.** Reveals, the About stack, the scroll cue, the menu and video playback respect reduced-motion where implemented.
10. **No environment secrets or API calls from the browser.** Project media and content are local.

---

## 7. Routes and navigation

| Destination | How it is reached |
| --- | --- |
| Home | Logo `#top`, menu Home |
| Featured Work | Hero CTA, menu Work, scroll cue, back links |
| About Me | Hero secondary CTA, menu About Me, resume fallback |
| Contact | Menu Contact |
| Case study | Project card title, media, or “View case study” |
| Previous / next case | Case-study pager |
| Missing case | Unknown `#/work/<slug>` renders fallback |

Menu labels: Home, Work, About Me, Resume, Contact.  
`LINKS.resume` is currently `"#"`; the menu intentionally falls back to `#about` because no resume file exists.

---

## 8. External links and integrations

| Purpose | Value |
| --- | --- |
| GitHub profile | <https://github.com/priyamanna13> |
| LinkedIn | <https://linkedin.com/in/priya-manna-387284375> |
| Email | <mailto:priyamanna1307@gmail.com> |
| Resume | Not supplied; placeholder |
| AeroTrace live | <https://aerotrace-a-q-i.vercel.app/> |
| AeroTrace source | <https://github.com/priyamanna13/AeroTrace-A-Q-I> |
| GitAtlas source | <https://github.com/priyamanna13/GitAtlas-Hackathon> |
| Google Fonts | Inter Tight and Instrument Serif via `index.html` |

No analytics, CMS, database, auth provider, payment provider or other integration is wired into the app.

---

## 9. Assets

Committed app assets live under:

- `public/images/priya-portrait.webp`
- `public/videos/aerotrace.mp4`
- `public/videos/git-atlas.mp4`
- `public/videos/emotional-weather-chat.mp4`
- `public/videos/gau-setu.mp4`
- `public/videos/posters/aerotrace.jpg`
- `public/videos/posters/git-atlas.jpg`
- `public/videos/posters/git-atlas-pipeline.jpg`
- `public/videos/posters/emotional-weather-chat.jpg`
- `public/videos/posters/gau-setu.jpg`

`Project videos/` contains the original source recordings with human-readable filenames. Root-level images and GitAtlas QA screenshots are source/process material, not runtime dependencies.

`public/videos/git-atlas.mp4.tmp` is an incomplete temporary download and is intentionally ignored. The finished `public/videos/git-atlas.mp4` is committed.

---

## 10. Handoff boundaries

- The source was not previously under Git; this repository begins with the handoff commit.
- Keep the existing design and copy unless explicitly asked to change them.
- Do not add a backend or env-dependent integration just to modernise the stack.
- Do not replace local project media with stock or generated placeholders.
- Preserve the Featured Work animation, View Case Study buttons, project ordering and outbound links.
- Read `DESIGN_SYSTEM.md`, `PROGRESS.md` and `NEXT_STEPS.md` before editing visual or copy layers.
