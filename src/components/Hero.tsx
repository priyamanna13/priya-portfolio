import AsciiFlowers from "./AsciiFlowers";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/* Architectural grid surface */}
      <div
        aria-hidden="true"
        className="arch-grid pointer-events-none absolute inset-0 -z-10"
      />

      <div className="relative mx-auto flex min-h-[100svh] w-full max-w-[1700px] flex-col px-5 pb-12 pt-24 md:px-10 md:pb-14 lg:px-16">
        {/* Animated ASCII bouquet — right half, reflowed on mobile */}
        <div className="relative order-1 h-[46svh] max-h-[440px] w-full sm:h-[52svh] md:absolute md:bottom-6 md:right-10 md:top-24 md:order-none md:h-auto md:max-h-none md:w-[52%] lg:right-14 lg:top-28 lg:w-[51%]">
          <AsciiFlowers />
        </div>

        {/* Typography anchored lower-left */}
        <div className="relative z-10 order-2 mt-8 w-full md:mt-auto md:max-w-[34rem] md:pb-6 lg:max-w-[38rem]">
          <p className="mb-6 hidden items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-muted md:flex">
            <span className="h-px w-9 bg-ink/20" />
            Creative Technologist
          </p>

          <h1 className="text-[clamp(4.2rem,16.5vw,12rem)] font-bold uppercase leading-[0.82] tracking-[-0.045em] text-ink">
            Priya
          </h1>

          <p className="mt-6 max-w-[24ch] font-serif text-[clamp(1.5rem,2.7vw,2.1rem)] italic leading-[1.15] text-ink">
            Where creativity meets code.
          </p>

          <p className="mt-4 max-w-[27rem] text-[15px] leading-[1.75] text-muted md:mt-5">
            Exploring the intersection of technology, design and human
            experiences — turning ideas into things people can interact with.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 md:mt-9">
            <a
              href="#work"
              className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40"
            >
              Explore My Work
              <span
                aria-hidden="true"
                className="text-[13px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              >
                ↗
              </span>
            </a>
            <a
              href="#about"
              className="group inline-flex items-center gap-2.5 border border-ink/25 px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-ink transition-colors duration-300 hover:border-ink hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink/40"
            >
              Know More About Me
              <span
                aria-hidden="true"
                className="text-[13px] transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#work"
        className="absolute bottom-6 right-5 z-20 hidden items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-ink md:right-10 md:flex lg:right-16"
      >
        Scroll to explore
        <span aria-hidden="true" className="scroll-arrow text-[12px]">
          ↓
        </span>
      </a>
    </section>
  );
}
