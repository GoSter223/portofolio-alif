"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

/**
 * Custom monochrome cursor dot that expands smoothly over interactive elements.
 * Automatically hidden on touch devices and when prefers-reduced-motion is active.
 */
export function CustomCursor() {
  const { isTouchDevice, prefersReducedMotion, mounted } = useDeviceCapabilities();
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { damping: 28, stiffness: 360, mass: 0.4 });
  const springY = useSpring(cursorY, { damping: 28, stiffness: 360, mass: 0.4 });

  useEffect(() => {
    if (!mounted || isTouchDevice || prefersReducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const interactive = target.closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]'
      );
      setIsHovered(Boolean(interactive));
    };

    const handleMouseLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [mounted, isTouchDevice, prefersReducedMotion, cursorX, cursorY, isVisible]);

  if (!mounted || isTouchDevice || prefersReducedMotion || !isVisible) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isHovered ? 42 : 10,
        height: isHovered ? 42 : 10,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className="pointer-events-none fixed top-0 left-0 z-[110] rounded-full bg-white mix-blend-difference"
    />
  );
}
