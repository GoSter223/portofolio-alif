"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Observes whether a container element is within or near the viewport.
 * Used to switch R3F <Canvas> frameloop between "always" and "demand" (or pause)
 * when off-screen.
 */
export function useInViewObserver<T extends HTMLElement = HTMLDivElement>(
  rootMargin = "150px 0px"
) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, inView };
}
