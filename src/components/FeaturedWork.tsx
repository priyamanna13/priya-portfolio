import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, caseStudyHref, type Project } from "../projects";
import ProjectVideo from "./ProjectVideo";
import "./FeaturedWork.css";

gsap.registerPlugin(ScrollTrigger);

function isPortrait(aspect: string) {
  const match = aspect.match(/\[(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)\]/);
  return match ? Number(match[1]) < Number(match[2]) : false;
}

function ProjectCard({
  project,
  index,
  cardRef,
}: {
  project: Project;
  index: number;
  cardRef: (element: HTMLElement | null) => void;
}) {
  const href = caseStudyHref(project.slug);
  const isGitAtlas = project.slug === "gitatlas";
  // GitAtlas was recorded vertically, but the app itself is a wide workspace.
  // Treat its featured card as landscape so the app can run edge to edge.
  const portrait = !isGitAtlas && isPortrait(project.aspect);

  return (
    <article
      ref={cardRef}
      className={`work-card work-card--${project.slug} ${
        portrait ? "work-card--portrait" : "work-card--landscape"
      }`}
      style={{ zIndex: 20 + index }}
      aria-labelledby={`work-title-${project.slug}`}
    >
      <div className="work-card__media">
        <ProjectVideo
          video={project.video}
          poster={project.poster}
          href={href}
          label={project.name}
          aspect="aspect-auto"
          focus={isGitAtlas ? "50% 50%" : project.focus}
          fit={isGitAtlas ? "cover" : "contain"}
          className="h-full w-full"
        />
      </div>

      <div className="work-card__body">
        <span className="work-card__index" aria-hidden="true">
          {project.number}
        </span>

        <div className="work-card__intro">
          <div className="work-card__meta">
            <span className="work-card__number">{project.number}</span>
            <span className="work-card__tags">{project.tags.join(" · ")}</span>
          </div>

          <h3
            id={`work-title-${project.slug}`}
            className="work-card__title"
          >
            <a href={href}>{project.name}</a>
          </h3>

          <p className="work-card__tagline">{project.tagline}</p>
          <p className="work-card__summary">{project.summary}</p>
        </div>

        <div className="work-card__actions">
          {project.live && (
            <a
              href={project.live.href}
              target="_blank"
              rel="noreferrer"
              className="work-card__action work-card__action--secondary"
            >
              {project.live.label}
              <span className="work-card__action-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          )}

          {project.github && (
            <a
              href={project.github.href}
              target="_blank"
              rel="noreferrer"
              className="work-card__action work-card__action--secondary"
            >
              {project.github.label}
              <span className="work-card__action-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          )}

          <a href={href} className="work-card__action work-card__action--primary">
            View case study
            <span className="work-card__action-arrow" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}

export default function FeaturedWork() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current.filter(Boolean);

    if (!section || cards.length === 0) return;

    const stackX = () => Math.max(10, Math.min(28, window.innerWidth * 0.016));
    const stackY = () => Math.max(9, Math.min(22, window.innerHeight * 0.014));

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + window.innerHeight * (cards.length + 0.7),
          pin: true,
          pinSpacing: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Every card waits at the same bottom-right launch point. Only the first
      // one is visible until its turn arrives.
      cards.forEach((card, index) => {
        timeline.set(
          card,
          {
            xPercent: -50,
            yPercent: -50,
            x: () => window.innerWidth * 0.34,
            y: () => window.innerHeight * 0.37,
            scale: 0.52,
            rotation: 6,
            autoAlpha: index === 0 ? 1 : 0,
            transformOrigin: "50% 50%",
          },
          0
        );
      });

      const step = 1.15;

      cards.forEach((card, index) => {
        const start = index * step;

        timeline.to(
          card,
          {
            x: 0,
            y: 0,
            scale: 1,
            rotation: 0,
            duration: 0.95,
            ease: "power3.out",
          },
          start
        );

        timeline.to(
          card,
          {
            autoAlpha: 1,
            duration: 0.18,
            ease: "power1.out",
          },
          start
        );

        // As this card lands, every card below it moves one place deeper into
        // the deck. It stays on screen; only the newest card becomes the front.
        cards.slice(0, index).forEach((underCard, underIndex) => {
          const depth = index - underIndex;

          timeline.to(
            underCard,
            {
              x: () => -stackX() * depth,
              y: () => -stackY() * depth,
              rotation: () => -1.35 * depth,
              duration: 0.78,
              ease: "power2.inOut",
            },
            start + 0.12
          );
        });
      });

      ScrollTrigger.refresh();
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      aria-labelledby="work-title"
      className="featured-work border-t border-line bg-paper"
    >
      <div className="work-stage">
        <div
          aria-hidden="true"
          className="surface-grid pointer-events-none absolute inset-0 z-0"
        />

        <h2
          className="work-stage__title"
          id="work-title"
          aria-label="Featured Work"
        >
          <span>Featured</span>{" "}
          <span>Work</span>
        </h2>

        <div className="work-deck">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={index}
              cardRef={(element) => {
                cardRefs.current[index] = element;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
