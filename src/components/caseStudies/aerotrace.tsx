import ProjectVideo from "../ProjectVideo";
import {
  CaseSection,
  MediaCaption,
  Prose,
  Roles,
  type Role,
} from "./parts";
import type { CaseContent } from "./types";

const STAGES = [
  {
    context: "ET Hackathon",
    title: "Initial prototype",
    summary:
      "A focused city-level start: Pune, four monitoring stations and a map-first way of reading the problem.",
    points: [
      "Four monitoring stations across Pune",
      "Actionable insights and plain-language pollution descriptions",
      "Affected areas visualised on the map",
      "Wind-cone visualisation for wind direction and potential pollutant dispersion",
      "No AI layer at this stage",
    ],
    note: "Shortlisted for the second round",
  },
  {
    context: "Google Cloud Code for Community",
    title: "From one city to a national picture",
    summary:
      "The prototype widened its geographic scope and gained the intelligence layer that shaped the product.",
    points: [
      "Expanded to seven Indian cities",
      "28 verified physical CAAQMS stations",
      "An AI layer added to the platform",
      "Expanded platform capabilities",
    ],
    note: "Top 10 finalists — Track 2",
  },
  {
    context: "Seva First Innovation Challenge",
    title: "Presenting to a jury",
    summary:
      "A different room, and a different test of the idea: explaining the product and its public value in front of a jury.",
    points: [
      "Shortlisted for virtual jury evaluation",
      "Presented the project to the jury",
    ],
    note: "Virtual jury evaluation",
  },
  {
    context: "PMJIT / National Green Earth Challenge",
    title: "Sustainable habitat, on the ground",
    summary:
      "The environmental framing moved to the foreground, with the project placed in a sustainability context.",
    points: [
      "Reached the semifinal stage",
      "Category: Sustainable Habitat – Air (Vayu)",
      "Received a token of appreciation and gifts",
    ],
    note: "Semifinalist",
  },
];

const ROLES: Role[] = [
  {
    name: "Priya Manna",
    role: "Product Design & Frontend Development",
    mine: true,
    points: [
      "Shaped the product experience from its early stages",
      "Designed the product screens and the overall UI/UX",
      "Worked on information hierarchy, navigation, user journeys and interactions",
      "Led frontend development and geographic UX, including map-related interactions",
    ],
  },
  {
    name: "Adarsh Maurya",
    role: "Backend Development",
    points: ["Backend architecture, APIs and data-related infrastructure"],
  },
  {
    name: "Anish Maurya",
    role: "AI Development",
    points: ["AI-related functionality, alerts and voice capabilities"],
  },
];

export function AeroTraceHero() {
  return (
    <figure>
      <ProjectVideo
        video="/videos/aerotrace.mp4"
        poster="/videos/posters/aerotrace.jpg"
        label="AeroTrace A(Q)I"
        aspect="aspect-[1400/699]"
      />
      <figcaption>
        <MediaCaption>
          <span>AeroTrace — geographic air-quality interface</span>
          <span>Hover to play the preview</span>
        </MediaCaption>
      </figcaption>
    </figure>
  );
}

export const aeroTraceCase: CaseContent = {
  tagline: "From monitoring air quality to investigating pollution.",
  meta: [
    { label: "Project", value: "Air-quality intelligence platform" },
    {
      label: "Team",
      value: "Priya Manna · Adarsh Maurya · Anish Maurya",
    },
    { label: "Scope", value: "Product design · Frontend · Geographic UX" },
  ],
  achievementsCaption:
    "Positions as awarded across four competition entries. Each stage changed the scope of the product.",
    achievements: [
    {
      event: "Google Cloud Code for Community",
      organiser: "Google Cloud",
      recognition: "Top 10 Finalist",
      meta: "Track 2",
    },
    {
      event: "National Green Earth Challenge",
      organiser: "PMJIT",
      recognition: "Semifinalist",
      meta: "Sustainable Habitat · Air (Vayu)",
    },
    {
      event: "ET Hackathon",
      recognition: "Shortlisted",
      meta: "Second round",
    },
    {
      event: "Seva First Innovation Challenge",
      recognition: "Shortlisted",
      meta: "Virtual jury evaluation",
    },
  ],
  hero: <AeroTraceHero />,
  body: (
    <>
      <CaseSection
        index="01"
        label="Overview"
        title="AQI is a number. The useful question is where it comes from."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Prose>
              <p>
                AeroTrace A(Q)I is an air-quality intelligence platform built to
                go beyond displaying a current AQI value. It connects
                observations from monitoring stations with geographic and
                environmental context, so a reading can be investigated rather
                than simply read.
              </p>
              <p>
                The interface brings live readings, affected areas, wind
                direction and source investigation into one geographic view.
                Plain-language pollution descriptions and actionable insights sit
                alongside the data, giving a non-specialist a way into the
                problem.
              </p>
              <p>
                The product was built iteratively through four different
                competition settings. Each iteration added scope and tested
                whether the same idea still made sense when it had to explain
                itself to a new audience.
              </p>
            </Prose>
          </div>

          <div className="lg:col-span-5">
            <dl className="grid grid-cols-3 border-y border-line">
              {[
                { value: "04", label: "Competition stages" },
                { value: "07", label: "Indian cities" },
                { value: "28", label: "CAAQMS stations" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="border-r border-line px-3 py-6 last:border-r-0 md:px-4"
                >
                  <dt className="text-[10.5px] uppercase leading-[1.55] tracking-[0.13em] text-charcoal/70">
                    {stat.label}
                  </dt>
                  <dd className="mt-2.5 text-[clamp(2.4rem,4vw,3.4rem)] font-bold leading-none tabular-nums tracking-[-0.045em]">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[10.5px] uppercase leading-[1.75] tracking-[0.13em] text-muted">
              Scope of the Google Cloud Code for Community iteration, across
              four competition stages in total.
            </p>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        index="02"
        label="Evolution"
        title="Four rooms, one product."
        intro="The prototype did not arrive fully formed. Its scope, data and audience changed with each competition, and the product had to keep its argument intact through all four."
      >
        <ol className="border-t border-ink">
          {STAGES.map((stage, index) => (
            <li
              key={stage.context}
              className="grid grid-cols-[2.4rem_1fr] gap-4 border-b border-line py-7 md:grid-cols-[5rem_1fr] md:gap-8 md:py-9"
            >
              <span className="text-[clamp(1.35rem,2.2vw,2rem)] font-bold leading-none tabular-nums tracking-[-0.04em] text-ink/25">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-muted">
                  {stage.context}
                </p>
                <h3 className="mt-2.5 max-w-[28ch] text-[clamp(1.35rem,2.2vw,1.8rem)] font-semibold leading-[1.18] tracking-[-0.025em]">
                  {stage.title}
                </h3>
                <p className="mt-3 max-w-[44rem] text-[16px] leading-[1.75] text-charcoal">
                  {stage.summary}
                </p>
                <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                  {stage.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[14.5px] leading-[1.7] text-charcoal"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.6em] h-1 w-1 shrink-0 bg-ink"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[10.5px] uppercase tracking-[0.15em] text-muted">
                  {stage.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection
        index="03"
        label="My Contribution"
        title="The interface, the information and the map."
        intro="A collaborative build. The product experience and frontend were my responsibility; backend and AI were led by teammates."
      >
        <Roles items={ROLES} />
      </CaseSection>

      <CaseSection
        index="04"
        label="Evaluation & Learnings"
        title="Context is the product."
      >
        <Prose>
          <p>
            AeroTrace moved from a city-level prototype with four stations to a
            multi-city platform with a national station set and an AI layer. The
            clearest lesson was that <strong>adding scope is only useful when the
            same interaction model can carry it.</strong> New cities, new stations and new
            intelligence had to fit the existing way of investigating a place,
            not become separate features.
          </p>
          <p>
            Designing geographic UX around environmental data also made the
            central idea concrete: <strong>an AQI value is a starting point,
            not an answer.</strong> People need place, movement and consequence — where the
            reading is, where the wind might carry it, and what it affects — to
            turn a number into a decision.
          </p>
          <p>
            The project has been shaped through competition iteration rather
            than a single production release. Broader coverage and deeper
            public use remain future work, not claims about the current build.
          </p>
        </Prose>
      </CaseSection>

      <CaseSection
        index="05"
        label="Future Direction"
        title="Where the platform could go next."
        intro="These are future possibilities, not implemented functionality."
      >
        <ul className="border-t border-line">
          {[
            "Expanding geographic coverage to more cities and regions",
            "Supporting more regional languages",
            "Exploring WhatsApp-based access and public interaction",
            "Exploring industry adoption and potential connections to carbon accounting and carbon-credit ecosystems",
          ].map((item) => (
            <li
              key={item}
              className="flex gap-3 border-b border-line py-5 text-[15.5px] leading-[1.75] text-charcoal"
            >
              <span
                aria-hidden="true"
                className="mt-[0.62em] h-px w-4 shrink-0 bg-ink/30"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CaseSection>
    </>
  ),
};
