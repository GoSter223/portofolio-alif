"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  lockScroll: () => void;
  unlockScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  lockScroll: () => {},
  unlockScroll: () => {},
});

/**
 * Initializes Lenis smooth scrolling and synchronizes its RAF loop
 * directly with GSAP ScrollTrigger. Exposes lockScroll/unlockScroll
 * so modals and popups prevent background page scrolling.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const { prefersReducedMotion, mounted } = useDeviceCapabilities();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const update = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [mounted, prefersReducedMotion]);

  const lockScroll = useCallback(() => {
    lenisRef.current?.stop();
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    }
  }, []);

  const unlockScroll = useCallback(() => {
    if (typeof document !== "undefined") {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    lenisRef.current?.start();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ lockScroll, unlockScroll }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
