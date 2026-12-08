import {
  CaseSection,
  Eyebrow,
  MediaCaption,
  ProjectStill,
  Prose,
  Roles,
} from "./parts";
import type { CaseContent } from "./types";

const JOURNEY = [
  {
    title: "Designathon",
    summary:
      "The initial concept took shape as a visual product rather than a written pitch.",
    points: [
      "Developed the initial concept",
      "Created the Figma screens and visual prototype",
      "Priya Manna played a major role in product UI/UX design",
    ],
  },
  {
    title: "World Youth Skills Day",
    summary:
      "The concept was taken public for the first time and presented as a business idea.",
    points: [
      "Presented GauSetu as a business idea",
      "Priya Manna participated as one of the speakers during the pitch",
    ],
  },
  {
    title: "Government-Backed Competition",
    summary:
      "A second presentation tested the business case rather than the screens.",
    points: [
      "Presented the concept again as a business idea",
      "Judges highlighted challenges around market competition, differentiation and business viability",
      "The feedback helped the team reconsider the direction",
    ],
  },
];

export function GauSetuHero() {
  return (
    <figure className="grid items-end gap-8 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-5">
        <ProjectStill
          src="/videos/posters/gau-setu.jpg"
          alt="GauSetu Figma prototype showing a breed-specific dairy product range"
          aspect="aspect-[699/1400]"
          className="mx-auto w-full max-w-[280px] md:mx-0"
        />
        <div className="mx-auto w-full max-w-[280px] md:mx-0">
          <MediaCaption>
            <span>Figma product screens</span>
            <span>Concept prototype</span>
          </MediaCaption>
        </div>
      </div>
      <div className="md:col-span-7">
        <div className="border-t border-ink pt-5">
          <p className="max-w-[25ch] font-serif text-[clamp(1.8rem,3.3vw,2.8rem)] italic leading-[1.18] tracking-[-0.01em]">
            A dairy brand built around the breed, the farmer and the product.
          </p>
          <p className="mt-6 max-w-[34rem] text-[16px] leading-[1.75] text-charcoal">
            GauSetu was an early-stage business concept and a designed product
            experience. It was never an operating dairy business.
          </p>
        </div>
      </div>
    </figure>
  );
}

export const gauSetuCase: CaseContent = {
  tagline: "Exploring a farmer-connected dairy ecosystem.",
  meta: [
    { label: "Project", value: "Early-stage dairy business concept" },
    {
      label: "Team",
      value: "Raj Mane · Adarsh Maurya · Anish Maurya · Priya Manna",
    },
    { label: "Output", value: "Figma prototype · Business pitch" },
  ],
  achievementsCaption:
    "Milestones from an early-stage concept. No award or competition ranking was received.",
  achievements: [
    {
      event: "GauSetu",
      recognition: "Product Prototype",
      detail: "Designed the Figma-based product experience.",
    },
    {
      event: "World Youth Skills Day",
      recognition: "Business Pitch",
      detail: "Presented the concept at World Youth Skills Day.",
    },
    {
      event: "Government-Backed Competition",
      recognition: "Competition Presentation",
      detail:
        "Presented the business concept at a government-backed competition.",
    },
  ],
  hero: <GauSetuHero />,
  body: (
    <>
      <CaseSection
        index="01"
        label="Overview"
        title="A proposed dairy ecosystem, not an operating one."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Prose>
              <p>
                GauSetu was an early-stage dairy business concept focused on
                connecting consumers with farmers and offering milk and dairy
                products from different cow breeds.
              </p>
              <p>
                The proposed range included milk, cheese and other dairy
                products, with an emphasis on breed-specific offerings, quality,
                farmer collaboration and better cattle-welfare practices. The
                idea was to make the origin of a product part of its value, not
                a footnote.
              </p>
              <p>
                This was a proposed business model and a designed prototype. It
                was not an established dairy operation, and it did not reach
                commercial launch.
              </p>
            </Prose>
          </div>

          <div className="lg:col-span-5">
            <dl className="border-t border-line">
              {[
                { label: "Range", value: "Milk, cheese and other dairy products" },
                { label: "Differentiator", value: "Breed-specific offerings" },
                { label: "Model", value: "Farmer collaboration" },
                { label: "Focus", value: "Quality and cattle welfare" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-line py-3.5"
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
          </div>
        </div>
      </CaseSection>

      <CaseSection
        index="02"
        label="Prototype"
        title="The concept, made visible."
        intro="The Figma screens were the centre of the work: a way to make a business idea concrete enough to discuss, test and pitch."
      >
        <div className="grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <ProjectStill
              src="/videos/posters/gau-setu.jpg"
              alt="GauSetu browse screen with dairy products presented by cow breed"
              aspect="aspect-[699/1400]"
              className="mx-auto w-full max-w-[360px] md:mx-0 md:max-w-[420px]"
            />
            <div className="mx-auto w-full max-w-[360px] md:mx-0 md:max-w-[420px]">
              <MediaCaption>
                <span>Product range and breed story</span>
                <span>Figma prototype</span>
              </MediaCaption>
            </div>
          </div>
          <div className="md:col-span-5 md:self-end">
            <ul className="border-t border-ink">
              {[
                {
                  label: "Product design",
                  value:
                    "A mobile experience built around browsing dairy products by breed.",
                },
                {
                  label: "Brand direction",
                  value:
                    "Packaging concepts and product imagery carried through the screens.",
                },
                {
                  label: "Purpose",
                  value:
                    "A prototype for pitching, not a production commerce build.",
                },
              ].map((row) => (
                <li
                  key={row.label}
                  className="border-b border-line py-4"
                >
                  <p className="text-[10.5px] uppercase tracking-[0.15em] text-muted">
                    {row.label}
                  </p>
                  <p className="mt-2.5 max-w-[28rem] text-[15px] leading-[1.75] text-charcoal">
                    {row.value}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </CaseSection>

      <CaseSection
        index="03"
        label="Project Journey"
        title="Three presentations, one evolving question."
        wide
      >
        <ol className="grid gap-px border-y border-line bg-line md:grid-cols-3">
          {JOURNEY.map((step, index) => (
            <li key={step.title} className="bg-paper px-5 py-6 md:px-6 md:py-7">
              <p className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-bold leading-none tabular-nums tracking-[-0.04em] text-ink/25">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 text-[clamp(1.35rem,1.7vw,1.6rem)] font-semibold leading-[1.25] tracking-[-0.025em]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-[1.7] text-charcoal">
                {step.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {step.points.map((point) => (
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
            </li>
          ))}
        </ol>
      </CaseSection>

      <CaseSection
        index="04"
        label="My Contribution"
        title="Screens and speaking."
      >
        <Roles
          items={[
            {
              name: "Priya Manna",
              role: "UI/UX Design & Business Pitching",
              mine: true,
              points: [
                "Made a substantial contribution to designing the Figma screens",
                "Helped translate the concept into a visual product prototype",
                "Participated as a speaker while pitching the business idea",
              ],
            },
          ]}
        />

        <div className="mt-10 border-t border-line pt-5">
          <Eyebrow>Team</Eyebrow>
          <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
            {["Raj Mane", "Adarsh Maurya", "Anish Maurya", "Priya Manna"].map(
              (member) => (
                <li key={member} className="text-[15px] text-charcoal">
                  {member}
                </li>
              )
            )}
          </ul>
        </div>
      </CaseSection>

      <CaseSection
        index="05"
        label="Evaluation & Learnings"
        title="A concept that taught us when to stop."
        intro="GauSetu was discontinued after its second presentation. The reasons are part of the project's outcome."
      >
        <Prose>
          <p>
            As a first-year team, we explored the business concept and received
            feedback that exposed the challenges of entering a highly competitive
            dairy market without a sufficiently differentiated proposition. The
            judges&rsquo; questions about market competition, differentiation and
            business viability were the right questions, and the concept did not
            yet have strong enough answers.
          </p>
          <p>
            <strong>We decided not to pursue the concept further.</strong> The project is best
            understood as an early product and business exploration: it helped us
            understand market positioning, direct competition and the importance
            of validating a business idea before investing further in its
            interface.
          </p>
          <p>
            <strong>The design work still stands as a prototype.</strong> The business did not
            proceed, and no product was launched.
          </p>
        </Prose>
      </CaseSection>
    </>
  ),
};
