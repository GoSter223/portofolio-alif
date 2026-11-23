"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "@/data/profile";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

/**
 * Glitch / scanline intro card displaying:
 *   < SOFTWARE ENGINEER />
 *   {{ /AI & FULL-STACK DEVELOPMENT }}
 *   ©2026
 * Followed by a smooth monochrome curtain reveal into the Hero section.
 */
export function Preloader() {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setProgress(100);
      const timer = setTimeout(() => setVisible(false), 350);
      return () => clearTimeout(timer);
    }

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 22) + 14;
      if (current >= 100) {
        current = 100;
        setProgress(100);
        clearInterval(interval);
        setTimeout(() => setVisible(false), 420);
      } else {
        setProgress(current);
      }
    }, 110);

    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1, y: 0 }}
          exit={{
            y: "-100%",
            opacity: 0.98,
            transition: {
              duration: prefersReducedMotion ? 0.2 : 0.75,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className="fixed inset-0 z-[120] flex flex-col justify-between bg-[#080808] px-6 py-8 text-[#f5f5f5] select-none sm:px-12 sm:py-10"
          role="status"
          aria-live="polite"
          aria-label="Loading portfolio"
        >
          {/* Scanline overlay */}
          <div className="scanlines pointer-events-none absolute inset-0 opacity-45" />

          {/* Top bar */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/15 pb-4 font-mono text-xs tracking-[0.2em] text-[#9a9a9a] uppercase">
            <span>SYS.BOOT // {profile.initials}</span>
            <button
              type="button"
              onClick={() => setVisible(false)}
              className="cursor-pointer text-[11px] text-[#9a9a9a] underline-offset-4 transition-colors hover:text-[#f5f5f5] hover:underline"
            >
              SKIP INTRO [ESC]
            </button>
          </div>

          {/* Center Glitch Title Card */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="relative"
            >
              {/* Main glitch title */}
              <p className="font-mono text-2xl font-bold tracking-[0.18em] text-[#f5f5f5] sm:text-4xl md:text-5xl">
                {profile.preloader.codeTitle}
              </p>
              {/* Glitch duplicate slice */}
              <p
                aria-hidden="true"
                className="glitch-layer pointer-events-none absolute inset-0 font-mono text-2xl font-bold tracking-[0.18em] text-[#d4d4d4] opacity-70 sm:text-4xl md:text-5xl"
              >
                {profile.preloader.codeTitle}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.35 }}
              className="mt-4 font-mono text-xs tracking-[0.26em] text-[#9a9a9a] sm:text-sm"
            >
              {profile.preloader.trackLabel}
            </motion.p>

            {/* Monochrome progress bar */}
            <div className="mt-8 h-[1px] w-56 overflow-hidden bg-white/15 sm:w-72">
              <motion.div
                className="h-full bg-[#f5f5f5]"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "easeOut", duration: 0.15 }}
              />
            </div>
          </div>

          {/* Bottom bar */}
          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-4 font-mono text-xs tracking-[0.22em] text-[#9a9a9a]">
            <span>{profile.preloader.copyright}</span>
            <span>{String(progress).padStart(3, "0")}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
