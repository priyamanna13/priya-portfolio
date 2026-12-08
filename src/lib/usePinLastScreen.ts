import { useEffect, useRef } from "react";

/** Distance from the document top, unaffected by transforms on the element. */
function documentTop(element: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = element;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * Holds a section's last screen against the bottom of the viewport once the
 * section has been read, so the following section can rise over it. The
 * transform is visual only; the document flow stays untouched.
 */
export function usePinLastScreen<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let baseBottom = 0;

    const measure = () => {
      baseBottom = documentTop(element) + element.offsetHeight;
    };

    const update = () => {
      const pinStart = baseBottom - window.innerHeight;
      const pin = Math.max(0, window.scrollY - pinStart);
      const next = pin > 0 ? `translate3d(0, ${pin}px, 0)` : "";
      if (element.style.transform !== next) {
        element.style.transform = next;
        element.style.willChange = next ? "transform" : "";
      }
    };

    const onResize = () => {
      measure();
      update();
    };

    measure();
    const observer = new ResizeObserver(onResize);
    observer.observe(element);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    update();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
      element.style.transform = "";
      element.style.willChange = "";
    };
  }, []);

  return ref;
}
