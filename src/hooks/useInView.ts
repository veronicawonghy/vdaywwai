import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  rootMargin?: string;
  threshold?: number | number[];
  /**
   * If true, the hook will stop observing once the element
   * has entered the viewport at least once.
   */
  once?: boolean;
}

/**
 * Small IntersectionObserver hook to trigger animations when elements
 * scroll into view.
 *
 * Usage:
 * const [ref, inView] = useInView({ rootMargin: "-10% 0px", threshold: 0.1 });
 * return <div ref={ref} className={inView ? "opacity-100" : "opacity-0"}>...</div>
 */
export function useInView<T extends HTMLElement>(
  { rootMargin = "0px", threshold = 0.1, once = true }: UseInViewOptions = {}
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { root: null, rootMargin, threshold }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [rootMargin, threshold, once]);

  return [ref, inView] as const;
}

