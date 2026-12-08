import type { ReactNode } from "react";
import { useInView } from "../../lib/useInView";

/** A one-way entrance for editorial blocks, matching the homepage reveal. */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "ink",
}: {
  children: ReactNode;
  tone?: "ink" | "paper";
}) {
  return (
    <p
      className={`text-[11px] uppercase leading-[1.7] tracking-[0.22em] ${
        tone === "paper" ? "text-paper/60" : "text-muted"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`max-w-[26ch] text-[clamp(2.15rem,4.1vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.04em] ${className}`}
    >
      {children}
    </h2>
  );
}

export function Prose({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`max-w-[68ch] space-y-6 text-[clamp(1.05rem,1.18vw,1.125rem)] font-normal leading-[1.8] text-charcoal [&_strong]:font-semibold [&_strong]:text-ink ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * A labelled editorial section: a quiet index column on the left, the content
 * on the right. `wide` uses the full measure for diagrams and timelines.
 */
export function CaseSection({
  index,
  label,
  title,
  intro,
  children,
  wide = false,
  className = "",
  id,
}: {
  index: string;
  label: string;
  title?: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  wide?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-24 border-t border-line ${className}`}
    >
      <div className="mx-auto max-w-[1700px] px-5 py-16 md:px-10 md:py-24 lg:px-16">
        <div
          className={
            wide ? "" : "grid gap-6 md:grid-cols-12 md:gap-10"
          }
        >
          <Reveal className={wide ? "mb-8 md:mb-10" : "md:col-span-3"}>
            <p className="flex items-baseline gap-3 text-[11px] uppercase tracking-[0.22em] text-muted">
              <span className="tabular-nums">{index}</span>
              <span aria-hidden="true" className="h-px w-5 bg-ink/25" />
              <span>{label}</span>
            </p>
          </Reveal>

          <div className={wide ? "min-w-0" : "min-w-0 md:col-span-9"}>
            {title && (
              <Reveal>
                <SectionHeading>{title}</SectionHeading>
              </Reveal>
            )}
            {intro && (
              <Reveal>
                <p className="mt-6 max-w-[68ch] border-l border-ink/25 pl-4 text-[clamp(1.1rem,1.25vw,1.2rem)] leading-[1.74] text-charcoal md:pl-5">
                  {intro}
                </p>
              </Reveal>
            )}
            <Reveal className={title || intro ? "mt-10 md:mt-12" : ""}>
              {children}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export type Achievement = {
  /** The competition or event is the subject of the entry. */
  event: string;
  organiser?: string;
  recognition: string;
  detail?: string;
  /** Round, track, category or other factual qualifier. */
  meta?: string;
  year?: string;
};

/** The high-contrast achievement band, placed directly after the hero. */
export function Achievements({
  items,
  caption,
}: {
  items: Achievement[];
  caption: string;
}) {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="scroll-mt-24 bg-ink text-paper"
    >
      <div className="mx-auto max-w-[1700px] px-5 py-14 md:px-10 md:py-20 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2
            id="achievements-heading"
            className="text-[clamp(2.3rem,7vw,5.4rem)] font-bold uppercase leading-[0.86] tracking-[-0.045em]"
          >
            Achievements
          </h2>
          <p className="max-w-[27rem] text-[11.5px] uppercase leading-[1.85] tracking-[0.15em] text-paper/55">
            {caption}
          </p>
        </div>

        <ul className="mt-10 border-t border-paper/25 md:mt-14">
          {items.map((item, index) => (
            <li
              key={`${item.event}-${index}`}
              className="grid grid-cols-[2.1rem_1fr] items-start gap-4 border-b border-paper/25 py-7 md:grid-cols-[4.5rem_1fr] md:gap-8 md:py-9"
            >
              <span className="pt-1.5 text-[11px] tabular-nums tracking-[0.2em] text-paper/40 md:pt-3">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between md:gap-8">
                  <h3 className="max-w-[25ch] text-[clamp(1.8rem,4.2vw,3.8rem)] font-bold uppercase leading-[0.94] tracking-[-0.045em] text-paper">
                    {item.event}
                  </h3>
                  <span className="mt-1 inline-flex w-fit shrink-0 items-center rounded-full border border-paper/30 px-3.5 py-2 text-[10.5px] uppercase leading-none tracking-[0.15em] text-paper/85 md:mt-2">
                    {item.recognition}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-1 text-[12px] uppercase leading-[1.7] tracking-[0.13em] text-paper/55">
                  {item.organiser && (
                    <span className="text-paper/80">{item.organiser}</span>
                  )}
                  {item.meta && <span>{item.meta}</span>}
                  {item.year && <span>{item.year}</span>}
                </div>

                {item.detail && (
                  <p className="mt-3 max-w-[52rem] text-[15px] leading-[1.75] text-paper/70 md:text-[15.5px]">
                    {item.detail}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export type Role = {
  name: string;
  role: string;
  points: string[];
  /** Highlights the portfolio owner's own contribution. */
  mine?: boolean;
};

export function Roles({ items }: { items: Role[] }) {
  return (
    <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.name}
          className={`border-t pt-5 ${
            item.mine ? "border-ink" : "border-line"
          }`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[clamp(1.35rem,1.8vw,1.7rem)] font-semibold tracking-[-0.025em]">
              {item.name}
            </h3>
            {item.mine && (
              <span className="text-[10px] uppercase tracking-[0.18em] text-muted">
                My role
              </span>
            )}
          </div>
          <p className="mt-2 text-[11px] uppercase leading-[1.7] tracking-[0.15em] text-muted">
            {item.role}
          </p>
          <ul className="mt-5 space-y-3">
            {item.points.map((point) => (
              <li
                key={point}
                className="flex gap-3 text-[15px] leading-[1.75] text-charcoal"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.62em] h-px w-3 shrink-0 bg-ink/30"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** A still from the project, framed like the video previews. */
export function ProjectStill({
  src,
  alt,
  aspect,
  fit = "contain",
  focus,
  className = "",
}: {
  src: string;
  alt: string;
  aspect: string;
  fit?: "contain" | "cover";
  focus?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#0B0B0A] ${aspect} ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={focus ? { objectPosition: focus } : undefined}
        className={`absolute inset-0 h-full w-full ${
          fit === "cover" ? "object-cover" : "object-contain"
        }`}
      />
    </div>
  );
}

export function MediaCaption({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-line pt-3 text-[10.5px] uppercase leading-[1.7] tracking-[0.14em] text-muted">
      {children}
    </p>
  );
}

/** A compact pair of labels used for status / implemented vs concept. */
export function StatusTag({
  children,
  tone = "solid",
}: {
  children: ReactNode;
  tone?: "solid" | "outline";
}) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1.5 text-[9.5px] uppercase leading-none tracking-[0.15em] ${
        tone === "solid"
          ? "bg-ink text-paper"
          : "border border-ink/25 text-muted"
      }`}
    >
      {children}
    </span>
  );
}
