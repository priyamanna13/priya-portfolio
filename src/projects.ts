/**
 * Featured Work content.
 *
 * Copy is limited to what the projects themselves support — no invented
 * metrics, outcomes or features. Videos and posters are the local assets.
 */

export type Project = {
  slug: string;
  number: string;
  name: string;
  /** One-line editorial line used at the top of the case study. */
  tagline: string;
  /** Short editorial line shown under the preview. */
  summary: string;
  /** Compact tags for the Featured Work card. */
  tags: string[];
  /** Full discipline list for the case-study hero. */
  categories: string[];
  video: string;
  poster: string;
  /** Tailwind aspect class matching the recording's own ratio (no cropping). */
  aspect: string;
  /** object-position for the preview media, when the framing needs nudging. */
  focus?: string;
  live?: { label: string; href: string };
  github?: { label: string; href: string };
};

export const PROJECTS: Project[] = [
  {
    slug: "aerotrace",
    number: "01",
    name: "AeroTrace A(Q)I",
    tagline: "Trace the air. Understand the source.",
    summary:
      "An urban air-quality intelligence platform that goes beyond displaying AQI numbers. AeroTrace A(Q)I combines live air-quality readings, geospatial analysis and pollution-source investigation to help uncover where pollution may be originating and turn environmental data into actionable insights.",
    tags: ["Product Design", "Frontend Development", "Geographic UX"],
    categories: [
      "Environmental Intelligence",
      "Product Design",
      "Frontend Development",
      "Geographic UX",
    ],
    video: "/videos/aerotrace.mp4",
    poster: "/videos/posters/aerotrace.jpg",
    aspect: "aspect-[1400/699]",
    live: {
      label: "Live Application",
      href: "https://aerotrace-a-q-i.vercel.app/",
    },
    github: {
      label: "GitHub Repository",
      href: "https://github.com/priyamanna13/AeroTrace-A-Q-I",
    },
  },
  {
    slug: "gitatlas",
    number: "02",
    name: "GitAtlas",
    tagline: "Your repository, understood by a team of AI agents.",
    summary:
      "An agentic AI workspace that reads and analyses GitHub repositories to uncover their architecture, dependencies and important files. Its multi-agent workflow helps developers understand unfamiliar codebases, generate automated documentation and prepare pull/push requests.",
    tags: ["Agentic AI", "Multi-Agent Systems", "Frontend Development"],
    categories: [
      "Agentic AI",
      "Multi-Agent Systems",
      "Developer Tools",
      "Product Design",
    ],
    video: "/videos/git-atlas.mp4",
    poster: "/videos/posters/git-atlas.jpg",
    aspect: "aspect-[9/16]",
    github: {
      label: "GitHub Repository",
      href: "https://github.com/priyamanna13/GitAtlas-Hackathon",
    },
  },
  {
    slug: "emotional-weather-chat",
    number: "03",
    name: "Emotional Weather Chat",
    tagline: "What if a conversation could change the weather around you?",
    summary:
      "An experimental conversational experience where emotions shape the surrounding digital atmosphere. By interpreting emotional cues in chat messages, the interface dynamically transforms its weather and visual mood, while adapting its experience to different times of day.",
    tags: ["Client Project", "Conversational UX", "Interactive Design"],
    categories: [
      "Client Project",
      "Conversational UX",
      "Interactive Visual Design",
    ],
    video: "/videos/emotional-weather-chat.mp4",
    poster: "/videos/posters/emotional-weather-chat.jpg",
    aspect: "aspect-[786/1400]",
  },
  {
    slug: "gausetu",
    number: "04",
    name: "GauSetu",
    tagline: "From Happy Cows to Happy House.",
    summary:
      "A breed-specific dairy ecosystem concept exploring how thoughtful digital experiences can connect farmers with a more organised dairy ecosystem. Designed as a mobile-first UI/UX prototype, GauSetu translates an early-stage business idea into a visual product experience.",
    tags: ["Product Concept", "UI/UX Design", "Business Pitch"],
    categories: ["Product Concept", "UI/UX Design", "Business Pitch"],
    video: "/videos/gau-setu.mp4",
    poster: "/videos/posters/gau-setu.jpg",
    aspect: "aspect-[699/1400]",
  },
];

/** The case studies read in this order, independent of the homepage grid. */
export const CASE_ORDER = [
  "aerotrace",
  "gitatlas",
  "emotional-weather-chat",
  "gausetu",
];

export const caseStudyHref = (slug: string) => `#/work/${slug}`;

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug);
}

export function getCaseNeighbours(slug: string) {
  const index = CASE_ORDER.indexOf(slug);
  if (index === -1) return null;

  const previous = CASE_ORDER[(index - 1 + CASE_ORDER.length) % CASE_ORDER.length];
  const next = CASE_ORDER[(index + 1) % CASE_ORDER.length];

  return {
    previous: getProject(previous)!,
    next: getProject(next)!,
  };
}
