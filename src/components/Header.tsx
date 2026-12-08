import { useEffect, useState } from "react";
import { LINKS, NAV } from "../site";
import {
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MenuIcon,
} from "./icons";

const iconButton =
  "grid h-9 w-9 place-items-center rounded-full text-charcoal/75 transition-colors duration-300 hover:bg-ink/[0.05] hover:text-ink focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-ink/40";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);

  // A marker at the top of the page tells us when the header is over content,
  // whichever element ends up owning the scroll.
  useEffect(() => {
    const sentinel = document.getElementById("page-edge");
    if (!sentinel || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setLifted(!(entries[entries.length - 1]?.isIntersecting ?? true)),
      { threshold: 0 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          lifted
            ? "border-line/80 bg-paper/85 backdrop-blur-md"
            : "border-transparent bg-paper/0"
        }`}
      >
        <div className="mx-auto flex max-w-[1700px] items-center justify-between px-5 py-5 md:px-10 md:py-7 lg:px-16">
          <a
            href="#top"
            className="text-[11px] font-semibold uppercase leading-none tracking-[0.26em] text-ink md:text-[12px]"
          >
            Priya Manna
          </a>

          <div className="flex items-center gap-0.5 md:gap-1">
            <a
              href={LINKS.github}
              aria-label="GitHub"
              target="_blank"
              rel="noreferrer"
              className={iconButton}
            >
              <GitHubIcon />
            </a>
            <a
              href={LINKS.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noreferrer"
              className={iconButton}
            >
              <LinkedInIcon />
            </a>
            <a href={LINKS.email} aria-label="Email" className={iconButton}>
              <MailIcon />
            </a>
            <span
              aria-hidden="true"
              className="mx-1.5 hidden h-4 w-px bg-ink/15 sm:block"
            />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className={iconButton}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="panel-in fixed inset-0 z-[60] flex flex-col bg-paper">
          <div className="flex items-center justify-between px-5 py-5 md:px-10 md:py-7 lg:px-16">
            <span className="text-[11px] font-semibold uppercase leading-none tracking-[0.26em] md:text-[12px]">
              Priya Manna
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className={iconButton}
            >
              <CloseIcon />
            </button>
          </div>

          <nav
            aria-label="Main"
            className="flex flex-1 flex-col justify-center px-5 pb-10 md:px-10 lg:px-16"
          >
            {NAV.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="menu-link flex w-fit items-baseline gap-4 py-1.5 text-[13vw] font-medium leading-[1.02] tracking-[-0.035em] sm:text-[9vw] md:py-2 md:text-[clamp(2.4rem,5.2vw,4.5rem)]"
              >
                <span className="w-6 shrink-0 text-[10px] font-normal tracking-[0.2em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-5 text-[10px] uppercase tracking-[0.2em] text-muted md:px-10 md:py-6 lg:px-16">
            <span>© {new Date().getFullYear()} Priya Manna</span>
            <span>Where creativity meets code.</span>
          </div>
        </div>
      )}
    </>
  );
}
