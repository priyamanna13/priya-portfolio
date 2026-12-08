import { useEffect, useRef, useState } from "react";

type Props = {
  video: string;
  poster: string;
  /** Case-study destination; the preview becomes clickable when provided. */
  href?: string;
  label?: string;
  className?: string;
  /** Tailwind aspect class for the frame. */
  aspect?: string;
  /** object-position for the poster and video, when framing needs nudging. */
  focus?: string;
  /** Contain the whole recording, or crop it to the frame's own ratio. */
  fit?: "contain" | "cover";
};

/**
 * Poster first, video on intent.
 *
 * Nothing is downloaded until the pointer (or a tap) asks for it, and the
 * element is paused and rewound on the way out so every hover starts at the
 * beginning. Reduced-motion visitors only ever see the poster.
 */
export default function ProjectVideo({
  video,
  poster,
  href,
  label,
  className = "",
  aspect = "aspect-[16/10]",
  focus,
  fit = "contain",
}: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const fitClass = fit === "cover" ? "object-cover" : "object-contain";

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = videoRef.current;
    if (!element) return;

    const onPlaying = () => setPlaying(true);
    const onPause = () => setPlaying(false);

    element.addEventListener("playing", onPlaying);
    element.addEventListener("pause", onPause);
    return () => {
      element.removeEventListener("playing", onPlaying);
      element.removeEventListener("pause", onPause);
    };
  }, []);

  const start = () => {
    const element = videoRef.current;
    if (!element || reducedMotion) return;

    // Attach the source on first intent only — no upfront video payload.
    const source = element.dataset.src;
    if (source && !element.getAttribute("src")) {
      element.src = source;
      element.load();
    }

    const attempt = element.play();
    if (attempt) attempt.catch(() => setPlaying(false));
  };

  const stop = () => {
    const element = videoRef.current;
    if (!element) return;

    element.pause();
    if (element.getAttribute("src")) element.currentTime = 0;
    setPlaying(false);
  };

  return (
    <div
      className={`group/preview relative overflow-hidden bg-[#0B0B0A] ${aspect} ${className}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") start();
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") stop();
      }}
    >
      <div className="absolute inset-0 transition-transform duration-[900ms] ease-out [@media(hover:hover)]:group-hover/preview:scale-[1.015]">
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          style={focus ? { objectPosition: focus } : undefined}
          className={`absolute inset-0 h-full w-full ${fitClass}`}
        />

        <video
          ref={videoRef}
          data-src={video}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          style={focus ? { objectPosition: focus } : undefined}
          className={`absolute inset-0 h-full w-full ${fitClass} transition-opacity duration-500 ease-out ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      {/* Hover affordance: states that the preview opens the case study. */}
      {href && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 border border-transparent transition-colors duration-500 group-hover/preview:border-white/25"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-paper/90 px-3.5 py-2 text-[9px] uppercase tracking-[0.16em] text-ink opacity-0 backdrop-blur-sm transition-opacity duration-300 [@media(hover:hover)]:flex group-hover/preview:opacity-100"
          >
            View case study
            <span className="text-[10px]">↗</span>
          </span>
        </>
      )}

      {/* Touch: a corner control keeps playback available without swallowing the link. */}
      <button
        type="button"
        aria-label={`${playing ? "Pause" : "Play"} ${label ?? "project"} preview`}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (playing) stop();
          else start();
        }}
        className="absolute bottom-2.5 right-2.5 z-30 hidden h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/30 bg-black/45 text-[9px] text-white/90 backdrop-blur-sm transition-colors duration-300 [@media(hover:none)]:grid"
      >
        <span aria-hidden="true">{playing ? "▮▮" : "▶"}</span>
      </button>

      {/* The whole preview opens the case study, on every pointer type. */}
      {href && (
        <a
          href={href}
          aria-label={`${label ?? "Project"} — open case study`}
          className="absolute inset-0 z-20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
        />
      )}
    </div>
  );
}
