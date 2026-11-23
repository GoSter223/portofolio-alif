"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/hooks/useTheme";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { useInViewObserver } from "@/hooks/useInViewObserver";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
});

const TechClusterScene = dynamic(() => import("./TechClusterScene"), {
  ssr: false,
});

/**
 * Lightweight monochrome SVG fallback rendered during Suspense hydration,
 * on low-end/mobile devices, or when `prefers-reduced-motion` is enabled.
 */
function StaticGeometricFallback({ label }: { label: string }) {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/40 p-6"
      role="img"
      aria-label={label}
    >
      <svg
        viewBox="0 0 240 240"
        className="h-44 w-44 opacity-60 transition-transform duration-700"
        fill="none"
      >
        <circle
          cx="120"
          cy="120"
          r="96"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="text-[var(--text-secondary)]"
        />
        <circle
          cx="120"
          cy="120"
          r="70"
          stroke="currentColor"
          strokeWidth="1"
          className="text-[var(--text-primary)]"
        />
        <polygon
          points="120,38 192,80 192,160 120,202 48,160 48,80"
          stroke="currentColor"
          strokeWidth="1.2"
          className="text-[var(--text-primary)]"
        />
        <polygon
          points="120,64 170,150 70,150"
          stroke="currentColor"
          strokeWidth="1"
          className="text-[var(--text-secondary)]"
        />
        <circle cx="120" cy="120" r="6" fill="currentColor" />
      </svg>
      <span className="absolute bottom-3 right-4 font-mono text-[10px] tracking-widest text-[var(--text-secondary)] uppercase">
        3D // STATIC MODE
      </span>
    </div>
  );
}

interface HeroCanvasWrapperProps {
  scrollProgress: number;
  mousePosition: { x: number; y: number };
}

export function HeroCanvasWrapper({
  scrollProgress,
  mousePosition,
}: HeroCanvasWrapperProps) {
  const { theme } = useTheme();
  const { isLowEndOrMobile, isTabVisible, mounted } = useDeviceCapabilities();
  const { ref, inView } = useInViewObserver<HTMLDivElement>("200px 0px");

  if (!mounted) {
    return (
      <div ref={ref} className="h-full w-full">
        <StaticGeometricFallback label="Loading 3D monochrome core" />
      </div>
    );
  }

  if (isLowEndOrMobile) {
    return (
      <div ref={ref} className="h-full w-full">
        <StaticGeometricFallback label="Monochrome geometric wireframe diagram" />
      </div>
    );
  }

  return (
    <div ref={ref} className="relative h-full w-full">
      <Suspense fallback={<StaticGeometricFallback label="Loading 3D monochrome core" />}>
        <HeroScene
          theme={theme}
          scrollProgress={scrollProgress}
          mousePosition={mousePosition}
          active={inView && isTabVisible}
        />
      </Suspense>
    </div>
  );
}

export function TechClusterCanvasWrapper() {
  const { theme } = useTheme();
  const { isLowEndOrMobile, isTabVisible, mounted } = useDeviceCapabilities();
  const { ref, inView } = useInViewObserver<HTMLDivElement>("150px 0px");

  if (!mounted || isLowEndOrMobile) {
    return (
      <div
        ref={ref}
        className="flex h-28 w-full items-center justify-center rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/40 px-4"
      >
        <div className="flex items-center gap-4 font-mono text-xs tracking-[0.25em] text-[var(--text-secondary)] uppercase">
          <span>[ AI ]</span>
          <span>•</span>
          <span>[ TS ]</span>
          <span>•</span>
          <span>[ 3D ]</span>
          <span>•</span>
          <span>[ RAG ]</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="relative h-44 w-full overflow-hidden rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/30"
    >
      <Suspense
        fallback={<StaticGeometricFallback label="Loading 3D tech cluster" />}
      >
        <TechClusterScene theme={theme} active={inView && isTabVisible} />
      </Suspense>
      <div className="pointer-events-none absolute bottom-2.5 right-3.5 font-mono text-[10px] tracking-widest text-[var(--text-secondary)] uppercase">
        R3F // FLOATING CLUSTER
      </div>
    </div>
  );
}
