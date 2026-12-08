import {
  CaseSection,
  Eyebrow,
  MediaCaption,
  ProjectStill,
  Prose,
  Roles,
  StatusTag,
} from "./parts";
import type { CaseContent } from "./types";

const TIME_SCREENS = [
  {
    name: "Morning",
    detail: "A dedicated morning interface.",
  },
  {
    name: "Afternoon",
    detail: "A distinct afternoon interface.",
  },
  {
    name: "Other hours",
    detail: "The interface adapts to the time of day.",
  },
];

const ATMOSPHERES = [
  "Rain and thunder for emotionally heavy moments",
  "Rainbows, birds and clouds for uplifting experiences",
  "Evening skies and shooting stars",
  "Aurora visuals designed to create a calming atmosphere",
];

export function WeatherHero() {
  return (
    <figure className="grid items-end gap-8 md:grid-cols-12 md:gap-10">
      <div className="md:col-span-7">
        <div className="border-t border-ink pt-5">
          <p className="max-w-[24ch] font-serif text-[clamp(1.8rem,3.3vw,2.9rem)] italic leading-[1.18] tracking-[-0.01em]">
            The interface changes with the hour, and with the tone of the
            conversation.
          </p>
          <p className="mt-6 max-w-[32rem] text-[16px] leading-[1.75] text-charcoal">
            Afternoon ambient, as the experience names it. A conversation is not
            contained in a chat window; it becomes the atmosphere around the
            window.
          </p>
        </div>
      </div>
      <div className="md:col-span-5">
        <ProjectStill
          src="/videos/posters/emotional-weather-chat.jpg"
          alt="Emotional Weather Chat afternoon interface, with a conversation and the label 'Afternoon Ambient'"
          aspect="aspect-[786/1400]"
          className="mx-auto w-full max-w-[300px]"
        />
        <div className="mx-auto w-full max-w-[300px]">
          <MediaCaption>
            <span>Afternoon ambient</span>
            <span>Client prototype</span>
          </MediaCaption>
        </div>
      </div>
    </figure>
  );
}

export const weatherCase: CaseContent = {
  tagline: "What if a conversation could change the weather around you?",
  meta: [
    { label: "Client", value: "Next Archers" },
    { label: "Engagement", value: "Client consultancy" },
    { label: "Scope", value: "UI/UX · Frontend · Interaction design" },
  ],
  achievementsCaption:
    "A client engagement rather than a competition entry.",
  achievements: [
    {
      event: "Next Archers",
      organiser: "Client consultancy",
      recognition: "Client Project",
      detail:
        "Developed as a client consultancy engagement for Next Archers.",
    },
  ],
  hero: <WeatherHero />,
  body: (
    <>
      <CaseSection
        index="01"
        label="Overview"
        title="A chat that leaves the chat window."
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Prose>
              <p>
                Emotional Weather Chat is an experimental conversational
                experience built with Next Archers. The interface responds to two
                things at once: the time of day, and the emotional tone of the
                user&rsquo;s messages.
              </p>
              <p>
                Rather than keeping the user inside a conventional chat
                interface, the experience transforms the surrounding visual
                atmosphere. A conversation that feels heavy brings rain and
                storm; a conversation that lifts brings a brighter sky.
              </p>
              <p>
                The concept combines conversational interaction, emotional cues,
                time-based screens and visual storytelling. It is a client
                project, not a formal internship or employment engagement.
              </p>
            </Prose>
          </div>

          <div className="lg:col-span-5">
            <div className="border-t border-ink pt-4">
              <Eyebrow>Status</Eyebrow>
              <dl className="mt-3 border-t border-line">
                {[
                  { label: "Time-based screens", value: "Implemented" },
                  { label: "Emotion-responsive weather", value: "Implemented" },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 border-b border-line py-3"
                  >
                    <dt className="text-[14px] leading-[1.6] text-charcoal">
                      {row.label}
                    </dt>
                    <dd>
                      <StatusTag>{row.value}</StatusTag>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </CaseSection>

      <section className="border-t border-line">
        <div className="mx-auto max-w-[1700px] px-5 py-14 md:px-10 md:py-20 lg:px-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <Eyebrow>02 — How It Works</Eyebrow>
                <h2 className="mt-5 max-w-[17ch] text-[clamp(2.15rem,3.6vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
                  Three layers of response.
                </h2>
                <div className="mt-8">
                  <ProjectStill
                    src="/videos/posters/emotional-weather-chat.jpg"
                    alt="Emotional Weather Chat interface after a message expressing sadness, with the surrounding sky beginning to shift"
                    aspect="aspect-[786/1400]"
                    className="mx-auto w-full max-w-[340px]"
                  />
                  <div className="mx-auto w-full max-w-[340px]">
                    <MediaCaption>
                      <span>Conversation and ambient state</span>
                      <span>Project interface</span>
                    </MediaCaption>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border-t border-ink">
                <div className="border-b border-line py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="flex items-baseline gap-3 text-[clamp(1.35rem,1.9vw,1.65rem)] font-semibold tracking-[-0.025em]">
                      <span className="text-[11px] font-normal tabular-nums tracking-[0.17em] text-muted">
                        01
                      </span>
                      Time-Based Screens
                    </h3>
                    <StatusTag>Implemented</StatusTag>
                  </div>
                  <p className="mt-4 max-w-[42rem] text-[16px] leading-[1.75] text-charcoal">
                    The interface changes according to the time of day, giving
                    the same conversation a different visual context in the
                    morning, the afternoon and at other hours.
                  </p>
                  <dl className="mt-5 grid gap-px bg-line sm:grid-cols-3">
                    {TIME_SCREENS.map((screen) => (
                      <div key={screen.name} className="bg-paper p-4">
                        <dt className="text-[10.5px] uppercase tracking-[0.13em] text-muted">
                          {screen.name}
                        </dt>
                        <dd className="mt-2 text-[14.5px] leading-[1.7] text-charcoal">
                          {screen.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="border-b border-line py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="flex items-baseline gap-3 text-[clamp(1.35rem,1.9vw,1.65rem)] font-semibold tracking-[-0.025em]">
                      <span className="text-[11px] font-normal tabular-nums tracking-[0.17em] text-muted">
                        02
                      </span>
                      Emotion-Responsive Weather
                    </h3>
                    <StatusTag>Implemented</StatusTag>
                  </div>
                  <p className="mt-4 max-w-[42rem] text-[16px] leading-[1.75] text-charcoal">
                    The system detects emotional cues in the user&rsquo;s
                    messages and changes the weather in response.
                  </p>
                  <div className="mt-5 grid gap-px bg-line sm:grid-cols-2">
                    <div className="bg-paper p-4">
                      <p className="text-[10.5px] uppercase tracking-[0.15em] text-muted">
                        Heavier cues
                      </p>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-charcoal">
                        Sadness, feeling down or emotional heaviness move the
                        scene toward rain and storm.
                      </p>
                    </div>
                    <div className="bg-paper p-4">
                      <p className="text-[10.5px] uppercase tracking-[0.15em] text-muted">
                        Lighter cues
                      </p>
                      <p className="mt-2.5 text-[15px] leading-[1.7] text-charcoal">
                        Happiness, feeling better or feeling okay move the scene
                        toward brighter, more uplifting weather.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="py-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="flex items-baseline gap-3 text-[clamp(1.35rem,1.9vw,1.65rem)] font-semibold tracking-[-0.025em]">
                      <span className="text-[11px] font-normal tabular-nums tracking-[0.17em] text-muted">
                        03
                      </span>
                      Atmospheric Experiences
                    </h3>
                    <StatusTag tone="outline">Visual concept</StatusTag>
                  </div>
                  <p className="mt-4 max-w-[42rem] text-[16px] leading-[1.75] text-charcoal">
                    The visual direction of the experience. These atmospheric
                    scenes are the concept language around the implemented
                    behaviour above, not separate product claims.
                  </p>
                  <ul className="mt-5 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                    {ATMOSPHERES.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[14.5px] leading-[1.7] text-charcoal"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.6em] h-1 w-1 shrink-0 bg-ink"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CaseSection
        index="03"
        label="My Contribution"
        title="Translating a creative brief into an interaction."
      >
        <Roles
          items={[
            {
              name: "Priya Manna",
              role: "UI/UX & Frontend Development",
              mine: true,
              points: [
                "Worked with the client’s creative vision and requirements",
                "Translated the requirements into the interface and interactive experience",
                "Contributed to the visual direction and frontend experience",
              ],
            },
          ]}
        />
      </CaseSection>

      <CaseSection
        index="04"
        label="Evaluation & Learnings"
        title="The brief was the design problem."
      >
        <Prose>
          <p>
            The work was an exercise in translating a client&rsquo;s creative
            vision into something interactive. The requirement was not a
            conventional chat interface with a theme applied; the atmosphere had
            to respond continuously to the conversation, while remaining
            coherent across different times of day.
          </p>
          <p>
            The strongest lesson was how tightly interaction and visual design
            are coupled in this kind of experience. <strong>A change of tone is also a
            change of colour, light, motion and pace.</strong>
          </p>
          <p>
            Designing those transitions as one system — rather than as separate
            visual states — is what makes the concept legible.
          </p>
          <p>
            <strong>The system detects emotional cues from messages.</strong> It is not presented
            as advanced psychological or clinical emotion recognition, and the
            atmospheric scenes describe the visual direction of the prototype
            rather than additional shipped functionality.
          </p>
        </Prose>
      </CaseSection>
    </>
  ),
};
