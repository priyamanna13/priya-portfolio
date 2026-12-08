import { useEffect } from "react";
import {
  caseStudyHref,
  getCaseNeighbours,
  getProject,
} from "../projects";
import { Footer } from "./Sections";
import { Achievements, Eyebrow, Reveal } from "./caseStudies/parts";
import { aeroTraceCase } from "./caseStudies/aerotrace";
import { gitAtlasCase } from "./caseStudies/gitatlas";
import { weatherCase } from "./caseStudies/weather";
import { gauSetuCase } from "./caseStudies/gausetu";
import type { CaseContent } from "./caseStudies/types";
import type { Project } from "../projects";

const CONTENT: Record<string, CaseContent> = {
  aerotrace: aeroTraceCase,
  gitatlas: gitAtlasCase,
  "emotional-weather-chat": weatherCase,
  gausetu: gauSetuCase,
};

const HOME_TITLE = "Priya Manna — Creative Technologist";

function Missing() {
  return (
    <main className="mx-auto max-w-[1700px] px-5 pb-32 pt-32 md:px-10 lg:px-16">
      <p className="text-[10px] uppercase tracking-[0.24em] text-muted">
        Case Study
      </p>
      <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.6rem)] font-semibold tracking-[-0.035em]">
        This case study doesn&rsquo;t exist.
      </h1>
      <a
        href="#work"
        className="mt-8 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 hover:border-ink"
      >
        <span aria-hidden="true">←</span> Back to Featured Work
      </a>
    </main>
  );
}

function CaseLinks({ project }: { project: Project }) {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1700px] px-5 py-12 md:px-10 md:py-16 lg:px-16">
        <div className="grid gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-3">
            <Eyebrow>Project Links</Eyebrow>
          </div>
          <div className="flex flex-wrap items-center gap-3 md:col-span-9">
            {project.live && (
              <a
                href={project.live.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-ink px-5 py-3.5 text-[10px] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40"
              >
                {project.live.label}
                <span aria-hidden="true" className="text-[12px]">
                  ↗
                </span>
              </a>
            )}
            {project.github && (
              <a
                href={project.github.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3.5 text-[10px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40"
              >
                {project.github.label}
                <span aria-hidden="true" className="text-[12px]">
                  ↗
                </span>
              </a>
            )}
            <a
              href="#work"
              className="inline-flex items-center gap-2 border border-ink/25 px-5 py-3.5 text-[10px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40"
            >
              <span aria-hidden="true">←</span>
              Back to Featured Work
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function CasePager({ project }: { project: Project }) {
  const neighbours = getCaseNeighbours(project.slug);
  if (!neighbours) return null;

  return (
    <nav
      aria-label="Case study navigation"
      className="border-t border-line"
    >
      <div className="mx-auto grid max-w-[1700px] sm:grid-cols-2">
        <a
          href={caseStudyHref(neighbours.previous.slug)}
          className="group border-b border-line px-5 py-9 transition-colors duration-300 hover:bg-ink/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ink/40 sm:border-b-0 sm:border-r md:px-10 md:py-12 lg:px-16"
        >
          <span className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-muted">
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            >
              ←
            </span>
            Previous Project
          </span>
          <span className="mt-3 block text-[clamp(1.45rem,2.5vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            {neighbours.previous.name}
          </span>
        </a>
        <a
          href={caseStudyHref(neighbours.next.slug)}
          className="group px-5 py-9 text-left transition-colors duration-300 hover:bg-ink/[0.025] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ink/40 sm:text-right md:px-10 md:py-12 lg:px-16"
        >
          <span className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.18em] text-muted sm:justify-end">
            Next Project
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </span>
          <span className="mt-3 block text-[clamp(1.45rem,2.5vw,2.1rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            {neighbours.next.name}
          </span>
        </a>
      </div>
    </nav>
  );
}

export default function CaseStudy({ slug }: { slug: string }) {
  const project = getProject(slug);
  const content = project ? CONTENT[project.slug] : undefined;

  useEffect(() => {
    document.title = project
      ? `${project.name} — Case Study — Priya Manna`
      : HOME_TITLE;
    return () => {
      document.title = HOME_TITLE;
    };
  }, [project]);

  if (!project || !content) {
    return (
      <>
        <Missing />
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="case-study relative">
        <div
          aria-hidden="true"
          className="surface-grid pointer-events-none absolute inset-0 -z-10"
        />

        <div className="mx-auto max-w-[1700px] px-5 pb-12 pt-28 md:px-10 md:pb-16 md:pt-36 lg:px-16">
          <Reveal>
            <a
              href="#work"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-muted transition-colors duration-300 hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink/40"
            >
              <span aria-hidden="true" className="text-[12px]">
                ←
              </span>
              Back to Featured Work
            </a>
          </Reveal>

          <div className="mt-9 grid gap-10 md:mt-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-8">
              <Reveal>
                <p className="flex items-baseline gap-3 text-[11px] tabular-nums uppercase tracking-[0.2em] text-muted">
                  <span>{project.number}</span>
                  <span aria-hidden="true" className="h-px w-5 bg-ink/25" />
                  <span>Case Study</span>
                </p>
              </Reveal>

              <Reveal delay={60}>
                <h1 className="mt-4 max-w-[17ch] text-[clamp(2.8rem,7.4vw,6.6rem)] font-bold uppercase leading-[0.87] tracking-[-0.05em]">
                  {project.name}
                </h1>
              </Reveal>

              <Reveal delay={120}>
                <p className="mt-7 max-w-[36rem] font-serif text-[clamp(1.65rem,2.8vw,2.45rem)] italic leading-[1.18] tracking-[-0.01em]">
                  {content.tagline}
                </p>
              </Reveal>

              <Reveal delay={160}>
                <ul className="mt-7 flex flex-wrap gap-2">
                  {project.categories.map((category) => (
                    <li
                      key={category}
                      className="border border-line px-3 py-2 text-[10.5px] uppercase leading-none tracking-[0.14em] text-muted"
                    >
                      {category}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <div className="md:col-span-4 md:self-end">
              <Reveal delay={100}>
                <dl className="border-t border-line">
                  {content.meta.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-6 border-b border-line/80 py-3.5"
                    >
                      <dt className="text-[10.5px] uppercase tracking-[0.15em] text-muted">
                        {row.label}
                      </dt>
                      <dd className="max-w-[62%] text-right text-[14.5px] leading-[1.65] text-charcoal">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>

          <Reveal className="mt-10 md:mt-14" delay={80}>
            {content.hero}
          </Reveal>
        </div>

        <Achievements
          items={content.achievements}
          caption={content.achievementsCaption}
        />

        {content.body}

        <CaseLinks project={project} />
        <CasePager project={project} />
      </main>
      <Footer />
    </>
  );
}
