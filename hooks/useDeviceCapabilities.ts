"use client";

import { useEffect, useState } from "react";

export interface DeviceCapabilities {
  prefersReducedMotion: boolean;
  isTouchDevice: boolean;
  isLowEndOrMobile: boolean;
  isTabVisible: boolean;
  mounted: boolean;
}

/**
 * Tracks user motion preferences, device capability tier, touch pointer status,
 * and document visibility so animations and 3D scenes adapt gracefully.
 */
export function useDeviceCapabilities(): DeviceCapabilities {
  const [state, setState] = useState<DeviceCapabilities>({
    prefersReducedMotion: false,
    isTouchDevice: false,
    isLowEndOrMobile: false,
    isTabVisible: true,
    mounted: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(pointer: coarse)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const evaluate = () => {
      const prefersReducedMotion = motionQuery.matches;
      const isTouchDevice =
        touchQuery.matches || "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 4 : 4;
      const isLowEndOrMobile = prefersReducedMotion || mobileQuery.matches || cores <= 2;
      const isTabVisible = document.visibilityState === "visible";

      setState({
        prefersReducedMotion,
        isTouchDevice,
        isLowEndOrMobile,
        isTabVisible,
        mounted: true,
      });
    };

    evaluate();

    const handleVisibility = () => evaluate();
    motionQuery.addEventListener("change", evaluate);
    touchQuery.addEventListener("change", evaluate);
    mobileQuery.addEventListener("change", evaluate);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      motionQuery.removeEventListener("change", evaluate);
      touchQuery.removeEventListener("change", evaluate);
      mobileQuery.removeEventListener("change", evaluate);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return state;
}
