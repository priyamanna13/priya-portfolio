import type { ReactNode } from "react";
import { LINKS } from "../site";
import { useMediaQuery } from "../lib/useMediaQuery";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-[10px] uppercase tracking-[0.24em] text-muted">{children}</p>
  );
}

const RECOGNITION = [
  {
    title: "National Green Earth Challenge",
    detail: "National-Level Semi-Finalist",
  },
  {
    title: "IIT Kharagpur Composit Ideathon 2026",
    detail: "3rd Prize",
  },
  {
    title: "ISSD Research Sprint 2026",
    detail: "Winner",
  },
];

function AboutCover() {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-[220px] flex-col justify-between px-5 pb-5 pt-3 md:min-h-[280px] md:px-10 md:pb-8 md:pt-6"
    >
      <span className="text-[9px] uppercase tracking-[0.24em] text-muted">
        Profile
      </span>
      <p className="mt-8 text-[clamp(3.2rem,8vw,6.5rem)] font-bold uppercase leading-[0.78] tracking-[-0.05em] text-ink">
        About
        <br />
        Me
      </p>
    </div>
  );
}

function ProfileCard() {
  return (
    <article aria-labelledby="about-title" className="grid md:grid-cols-[30%_1fr]">
      {/* Portrait sits flush to the card edge and dissolves into the paper. */}
      <div className="relative h-[156px] overflow-hidden sm:h-[200px] md:h-auto md:min-h-[540px]">
        <img
          src="/images/priya-portrait.webp"
          alt="Priya Manna"
          draggable={false}
          className="about-portrait absolute inset-0 h-full w-full object-cover object-top md:object-center"
        />
      </div>

      <div className="flex flex-col px-5 pb-6 pt-5 md:min-h-[540px] md:px-9 md:pb-8 md:pt-8 lg:px-11 lg:py-9">
        <div>
          <p className="text-[9.5px] uppercase tracking-[0.24em] text-muted md:text-[10px]">
            About Me
          </p>
          <h2
            id="about-title"
            className="mt-2.5 font-serif text-[clamp(2.45rem,4.2vw,3.65rem)] leading-[0.92] tracking-[-0.02em] text-ink md:mt-3"
          >
            Priya Manna
          </h2>
          <p className="mt-2.5 text-[9.5px] uppercase leading-[1.7] tracking-[0.16em] text-muted md:mt-3 md:text-[10px]">
            Computer Engineering Student
            <span aria-hidden="true" className="mx-1.5 text-ink/35">·</span>
            Creative Technologist
          </p>
          <p className="mt-4 max-w-[54ch] text-[12.5px] leading-[1.75] text-charcoal/80 md:mt-5 md:text-[13.5px]">
            Exploring the intersection of AI, software development and creative
            design. I enjoy turning ideas into meaningful digital experiences.
          </p>
        </div>

        <div className="mt-6 grid gap-5 border-t border-line pt-5 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] sm:gap-8 md:mt-auto md:pt-6">
          <div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-muted">
              Education
            </p>
            <p className="mt-2 text-[12.5px] font-medium leading-[1.55] text-ink md:text-[13px]">
              B.E. Computer Engineering
            </p>
            <p className="mt-0.5 text-[11.5px] leading-[1.55] text-muted">
              Thakur College of Engineering &amp; Technology (TCET)
            </p>
          </div>

          <div>
            <p className="text-[9px] uppercase tracking-[0.22em] text-muted">
              Recognition
            </p>
            <ul className="mt-2 space-y-1.5">
              {RECOGNITION.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-2 text-[11.5px] leading-[1.55] text-charcoal md:text-[12px]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-[0.62em] h-px w-2.5 shrink-0 bg-ink/30"
                  />
                  <span>
                    {item.title}
                    <span className="text-muted"> — {item.detail}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 border-t border-line pt-4 md:mt-5 md:pt-5">
          <p className="text-[9px] uppercase tracking-[0.22em] text-muted">
            Technical Interests
          </p>
          <p className="mt-1.5 text-[11.5px] leading-[1.7] tracking-[0.01em] text-charcoal md:text-[12.5px]">
            AI/ML <span aria-hidden="true" className="mx-1 text-muted">·</span>
            Full Stack Development
            <span aria-hidden="true" className="mx-1 text-muted">·</span>
            UI/UX
            <span aria-hidden="true" className="mx-1 text-muted">·</span>
            Creative Technology
          </p>
        </div>
      </div>
    </article>
  );
}

export function About() {
  // Keep the stack on phones too; only tune the pin for the shorter viewport.
  const compact = useMediaQuery("(max-width: 767px)");

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-sheet relative z-[2] scroll-mt-20 border-t border-line bg-paper md:scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="surface-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="mx-auto w-full max-w-[1240px] px-5 py-16 md:px-10 md:py-24 lg:px-12">
        <ScrollStack
          className="about-stack"
          useWindowScroll
          smoothScroll={false}
          snap={false}
          stackPosition={compact ? "8%" : "15%"}
          holdDistance={compact ? 220 : 300}
          itemDistance={compact ? 36 : 56}
          itemStackDistance={compact ? 18 : 32}
          itemScale={0.04}
          baseScale={0.96}
          dimAmount={0.12}
        >
          <ScrollStackItem itemClassName="about-card about-cover">
            <AboutCover />
          </ScrollStackItem>
          <ScrollStackItem itemClassName="about-card">
            <ProfileCard />
          </ScrollStackItem>
        </ScrollStack>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section
      id="contact"
      className="contact-stack section-sheet relative z-[3] flex min-h-[100svh] scroll-mt-20 items-center border-t border-line bg-paper md:scroll-mt-24"
    >
      <div className="mx-auto max-w-[1700px] px-5 py-20 md:px-10 md:py-28 lg:px-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <Eyebrow>Contact</Eyebrow>
          </div>
          <div className="md:col-span-8">
            <h2 className="max-w-[20ch] text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
              Let&rsquo;s make something thoughtful.
            </h2>
            <a
              href={LINKS.email}
              className="mt-8 inline-block border-b border-ink/30 pb-1 text-[clamp(1rem,1.6vw,1.25rem)] transition-colors duration-300 hover:border-ink"
            >
              Say hello
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative z-[4] border-t border-line bg-paper">
      <div className="mx-auto flex max-w-[1700px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-[10px] uppercase tracking-[0.2em] text-muted md:px-10 lg:px-16">
        <span>© {new Date().getFullYear()} Priya Manna</span>
        <span>Portfolio — built with code &amp; care</span>
      </div>
    </footer>
  );
}
