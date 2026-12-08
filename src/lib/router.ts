import { useEffect, useState } from "react";

export type Route = { name: "home" } | { name: "caseStudy"; slug: string };

/**
 * Tiny hash router. Case studies live at #/work/<slug> so the existing
 * in-page anchors (#work, #about, #contact) keep working untouched.
 */
function parse(hash: string): Route {
  const match = /^#\/work\/([a-z0-9-]+)$/i.exec(hash);
  return match
    ? { name: "caseStudy", slug: match[1].toLowerCase() }
    : { name: "home" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return route;
}

/** Scroll to the top for a case study, or to the anchor the hash names. */
export function useRouteScroll(route: Route) {
  useEffect(() => {
    if (route.name === "caseStudy") {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const id = window.location.hash.replace(/^#/, "");
    if (!id || id.startsWith("/")) return;

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [route]);
}
