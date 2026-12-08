import {
  CaseSection,
  Eyebrow,
  MediaCaption,
  ProjectStill,
  Prose,
  Roles,
  type Role,
} from "./parts";
import type { CaseContent } from "./types";

const CAPABILITIES = [
  {
    title: "Repository Analysis",
    detail:
      "Analyses repositories to understand their structure, architecture and important components.",
  },
  {
    title: "Dependency Insights",
    detail: "Identifies the dependencies and technologies used within a project.",
  },
  {
    title: "Important File Discovery",
    detail:
      "Highlights important files and relevant components within a repository.",
  },
  {
    title: "Automated Documentation",
    detail: "Generates project documentation based on repository analysis.",
  },
  {
    title: "Security & Complexity Assessment",
    detail:
      "Evaluates potential security risks and software complexity to provide engineering insights.",
  },
  {
    title: "Context-Aware Repository Chat",
    detail:
      "Lets developers ask questions about a repository and receive context-aware answers.",
  },
  {
    title: "AI-Assisted Pull Request Generation",
    detail:
      "Generates pull-request drafts and assists with repository improvement workflows.",
  },
  {
    title: "Repository Comparison",
    detail:
      "Compares repositories to help developers understand differences and evaluate their structures.",
  },
  {
    title: "AI Engineering Recommendations",
    detail: "Provides actionable suggestions for improving software repositories.",
  },
];

const PIPELINE = [
  {
    name: "Repository Fetcher",
    detail: "Retrieves repository information from GitHub.",
    tech: ["GitHub REST API"],
  },
  {
    name: "Perception Agent",
    detail:
      "Processes repository information and identifies relevant codebase context.",
  },
  {
    name: "Reasoning Agent",
    detail: "Performs the primary repository analysis.",
    tech: ["Groq", "Llama models"],
  },
  {
    name: "Validation Layer",
    detail:
      "Independently validates and strengthens the primary findings.",
    tech: ["Microsoft Azure AI Foundry", "Phi-4-mini-reasoning"],
  },
  {
    name: "Analysis Fusion Engine",
    detail: "Combines the analysis and validation outputs into one result.",
  },
  {
    name: "Action Agent",
    detail:
      "Handles the resulting actions, including documentation and pull-request generation.",
  },
  {
    name: "Interactive Dashboard",
    detail: "Presents the results to the developer.",
  },
];

const STACK = [
  { label: "Backend", items: ["Python", "FastAPI", "Uvicorn"] },
  {
    label: "AI & Reasoning",
    items: [
      "Groq",
      "Llama models",
      "Microsoft Azure AI Foundry",
      "Azure OpenAI",
      "Phi-4-mini-reasoning",
    ],
  },
  { label: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
  { label: "APIs", items: ["GitHub REST API", "GitHub Models"] },
  { label: "Visualisation", items: ["NetworkX", "Matplotlib"] },
];

const ROLES: Role[] = [
  {
    name: "Priya Manna",
    role: "Product Ideation & Frontend Development",
    mine: true,
    points: [
      "Played a major role in conceptualising and shaping GitAtlas",
      "Contributed to defining the product experience and its user-facing capabilities",
      "Worked on frontend development",
    ],
  },
  {
    name: "Ashish Maurya",
    role: "Product Ideation & Backend Development",
    points: [
      "Played a major role in product ideation",
      "Built the backend infrastructure and technical backbone",
      "Handled frontend-backend integration and the technical connections between the interface and backend functionality",
    ],
  },
  {
    name: "Adarsh Maurya",
    role: "Business Strategy & Data",
    points: ["Handled business-related aspects and data-related work"],
  },
];

const ROADMAP = [
  "AI code review agent",
  "GitHub pull request creation",
  "VS Code extension",
  "Docker deployment",
  "Enterprise repository analytics",
  "CI/CD integration",
];

export function GitAtlasHero() {
  return (
    <figure>
      <ProjectStill
        src="/videos/posters/git-atlas-pipeline.jpg"
        alt="GitAtlas live agent pipeline, showing Groq reasoning, Azure Phi-4-mini-reasoning validation and a generated modernisation plan"
        aspect="aspect-[1000/488]"
        fit="cover"
        focus="50% 42%"
      />
      <figcaption>
        <MediaCaption>
          <span>GitAtlas — live agent pipeline during repository analysis</span>
          <span>Frame from the project recording</span>
        </MediaCaption>
      </figcaption>
    </figure>
  );
}

function AgentPipeline() {
  return (
    <ol className="mt-9 border-t border-paper/20">
      {PIPELINE.map((step, index) => (
        <li
          key={step.name}
          className="relative flex gap-4 border-b border-paper/20 py-5 md:gap-6 md:py-6"
        >
          <span className="relative z-10 mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-paper/30 text-[10px] tabular-nums tracking-[0.08em] text-paper/70">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="text-[clamp(1.2rem,1.6vw,1.4rem)] font-semibold leading-tight tracking-[-0.02em]">
              {step.name}
            </h3>
            <p className="mt-2 max-w-[38rem] text-[14.5px] leading-[1.7] text-paper/65">
              {step.detail}
            </p>
            {step.tech && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {step.tech.map((tech) => (
                  <span
                    key={tech}
                    className="border border-paper/25 px-2.5 py-1.5 text-[9.5px] uppercase leading-none tracking-[0.13em] text-paper/70"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export const gitAtlasCase: CaseContent = {
  tagline: "Your repository, understood by a team of AI agents.",
  meta: [
    {
      label: "Project",
      value: "Multi-agent repository intelligence",
    },
    {
      label: "Team",
      value: "Priya Manna · Ashish Maurya · Adarsh Maurya",
    },
    { label: "Built with", value: "Groq · Microsoft Azure AI Foundry" },
  ],
  achievementsCaption:
    "Awards and shortlists earned across three competitions, from a first ideathon concept to a working prototype.",
  achievements: [
    {
      event: "ISSD Research Competition",
      organiser: "ISSD",
      recognition: "First Place",
    },
    {
      event: "IIT Kharagpur Composit Ideathon",
      organiser: "IIT Kharagpur",
      recognition: "Third Prize",
      detail: "Composite Ideathon, IIT Kharagpur.",
    },
    { event: "Ideaverse", recognition: "Shortlisted" },
  ],
  hero: <GitAtlasHero />,
  body: (
    <>
      <CaseSection
        index="01"
        label="Overview"
        title="A repository, turned into an engineering workspace."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Prose>
              <p>
                GitAtlas is an Agentic AI-powered repository intelligence
                platform.
              </p>
              <p>
                A developer provides a GitHub repository URL, and specialised AI
                agents work through the codebase: reading its structure, mapping
                dependencies, identifying important files, generating
                documentation, assessing security and complexity, comparing
                repositories and recommending improvements.
              </p>
              <p>
                <strong>The interesting shift is not any single analysis.</strong> It is that the
                analyses are brought together in one workspace, with a shared
                understanding of the repository, instead of being scattered
                across separate tools and disconnected prompts.
              </p>
              <p>
                GitAtlas is built as a collaborative multi-agent system. Groq
                handles the primary reasoning, Microsoft Azure AI Foundry with
                Phi-4-mini-reasoning independently validates it, and a fusion
                engine merges both outputs into the report the developer sees.
              </p>
            </Prose>
          </div>

          <div className="lg:col-span-5">
            <dl className="border-t border-line">
              {[
                { label: "System", value: "Specialised collaborating agents" },
                { label: "Reasoning", value: "Groq · Llama models" },
                {
                  label: "Validation",
                  value: "Azure AI Foundry · Phi-4-mini-reasoning",
                },
                { label: "Delivery", value: "Real-time SSE streaming" },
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
        label="Capabilities"
        title="Nine jobs, one repository context."
        intro="Each capability uses the same underlying analysis rather than asking the developer to re-explain the repository."
      >
        <ol className="grid columns-1 gap-x-10 border-t border-ink sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((capability, index) => (
            <li
              key={capability.title}
              className="border-b border-line py-6"
            >
              <p className="text-[10px] tabular-nums tracking-[0.17em] text-muted">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2.5 text-[16.5px] font-semibold leading-[1.35] tracking-[-0.015em]">
                {capability.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.7] text-charcoal">
                {capability.detail}
              </p>
            </li>
          ))}
        </ol>
      </CaseSection>

      <section className="border-t border-line bg-ink text-paper">
        <div className="mx-auto max-w-[1700px] px-5 py-14 md:px-10 md:py-20 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <Eyebrow tone="paper">03 — Architecture</Eyebrow>
              <h2 className="mt-5 max-w-[14ch] text-[clamp(2.4rem,4.2vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                Behind the intelligence.
              </h2>
              <p className="mt-6 max-w-[28rem] text-[16px] leading-[1.75] text-paper/70">
                GitAtlas is not a single model answering a single prompt. A
                structured pipeline moves a repository from retrieval to
                validated analysis, then to action.
              </p>

              <div className="mt-8 border border-paper/20 p-5">
                <p className="text-[10.5px] uppercase tracking-[0.17em] text-paper/55">
                  Two models, one answer
                </p>
                <p className="mt-3 text-[15.5px] leading-[1.75] text-paper/80">
                  The Groq Reasoning Agent produces the primary analysis. Azure
                  Phi-4 independently checks architectural findings, security
                  results and confidence, and the Analysis Fusion Engine merges
                  both into a single result.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AgentPipeline />
              <p className="mt-7 flex items-start gap-3 text-[14.5px] leading-[1.75] text-paper/70">
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-paper/60"
                />
                Analysis progress is streamed to the dashboard in real time over
                SSE, so a long-running agent workflow stays legible while it
                runs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CaseSection
        index="04"
        label="My Contribution"
        title="A product shaped with the team, and a frontend to carry it."
        intro="GitAtlas was a collaborative build. Product ideation was shared; the backend and business work belonged to teammates."
      >
        <Roles items={ROLES} />
      </CaseSection>

      <CaseSection
        index="05"
        label="Technology"
        title="What the prototype actually runs on."
        intro="Verified against the project repository and its documented stack."
      >
        <dl className="border-t border-ink">
          {STACK.map((group) => (
            <div
              key={group.label}
              className="grid gap-2 border-b border-line py-6 sm:grid-cols-[9rem_1fr] sm:gap-8"
            >
              <dt className="text-[10.5px] uppercase leading-[1.7] tracking-[0.15em] text-muted">
                {group.label}
              </dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-[15px] leading-[1.65] text-charcoal"
                  >
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </CaseSection>

      <CaseSection
        index="06"
        label="Evaluation & Learnings"
        title="From an ideathon concept to a working prototype."
      >
        <Prose>
          <p>
            GitAtlas began as an ideathon concept and became a working
            multi-agent repository intelligence prototype. Building it meant
            holding three things together: a product idea, an analysis pipeline
            spanning two model providers, and an interface that could make a
            long-running agent workflow understandable.
          </p>
          <p>
            <strong>The main learning was orchestration.</strong> Groq&rsquo;s reasoning output
            was useful, but the Azure validation layer changed the character of
            the result: findings had to be checked, merged and explained rather
            than simply generated. That made it clear how much of an agentic
            product is coordination, not prompting.
          </p>
          <p>
            Presenting the project across multiple competitions sharpened the
            product story around the multi-agent system and the specific
            workflow it unified.
          </p>
          <p>
            After evaluating the developer-tools market, we recognised that many
            individual capabilities were already available through established
            tools. We decided not to pursue further development without a
            stronger differentiating proposition.
          </p>
        </Prose>
      </CaseSection>

      <CaseSection
        index="07"
        label="Roadmap"
        title="What is planned, not shipped."
        intro="These are future directions from the project roadmap. They are not implemented functionality."
      >
        <ul className="grid border-t border-line sm:grid-cols-2">
          {ROADMAP.map((item) => (
            <li
              key={item}
              className="flex gap-3 border-b border-line py-5 text-[15px] leading-[1.7] text-charcoal sm:[&:nth-child(odd)]:pr-8"
            >
              <span
                aria-hidden="true"
                className="mt-[0.62em] h-px w-4 shrink-0 bg-ink/30"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-[68ch] text-[14.5px] leading-[1.8] text-charcoal">
          The current build generates pull-request drafts inside GitAtlas.
          Creating a pull request on GitHub, or pushing code to a repository, is
          not implemented.
        </p>
      </CaseSection>
    </>
  ),
};
