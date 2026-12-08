import { useEffect, useRef } from "react";

/**
 * Adds `is-visible` once an element enters the viewport, so the CSS reveal
 * stays a one-way transition and never fights scrolling.
 */
export function useInView<T extends HTMLElement>(rootMargin = "0px 0px -10% 0px") {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin, threshold: 0.08 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return ref;
}
