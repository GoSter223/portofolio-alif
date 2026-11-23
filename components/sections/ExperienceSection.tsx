"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/data/profile";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Node coordinates matching the 4 milestones along the horizontal wavy SVG path (viewBox 0 0 1200 220)
const WAVE_NODES = [
  { cx: 135, cy: 110 },
  { cx: 445, cy: 62 },
  { cx: 755, cy: 158 },
  { cx: 1065, cy: 110 },
];

/**
 * Section 4 — Experience:
 * - Wavy horizontal SVG timeline that draws itself on scroll via GSAP stroke-dashoffset
 * - Circular nodes, date, title, organization, description, and badges ("Current role", "Ongoing")
 * - Vertical timeline layout on mobile devices
 */
export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const horizontalWaveRef = useRef<SVGPathElement>(null);
  const verticalWaveRef = useRef<SVGPathElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (horizontalWaveRef.current) {
        const length = horizontalWaveRef.current.getTotalLength();
        gsap.set(horizontalWaveRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(horizontalWaveRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "bottom 78%",
            scrub: 0.8,
          },
        });
      }

      if (verticalWaveRef.current) {
        const vLength = verticalWaveRef.current.getTotalLength();
        gsap.set(verticalWaveRef.current, {
          strokeDasharray: vLength,
          strokeDashoffset: vLength,
        });

        gsap.to(verticalWaveRef.current, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            end: "bottom 80%",
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-label="Professional Experience"
      className="relative w-full border-b border-[var(--border-line)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <div className="mb-14 border-b border-[var(--border-line)] pb-10">
          <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[var(--text-secondary)] uppercase">
            04 // CAREER TRAJECTORY
          </p>
          <SplitHeading text={profile.experience.heading} />
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {profile.experience.description}
          </p>
        </div>

        {/* DESKTOP: Wavy Horizontal SVG Timeline + 4 Milestone Columns */}
        <div className="hidden lg:block">
          <div className="relative mb-6 w-full">
            <svg
              viewBox="0 0 1200 220"
              className="h-44 w-full overflow-visible"
              fill="none"
              aria-hidden="true"
            >
              {/* Faint background guide wave */}
              <path
                d="M 20 110 C 180 110, 280 20, 445 62 C 610 104, 610 195, 755 158 C 900 120, 950 110, 1180 110"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="2"
                strokeDasharray="4 6"
              />

              {/* Self-drawing foreground wave animated by GSAP ScrollTrigger */}
              <path
                ref={horizontalWaveRef}
                d="M 20 110 C 180 110, 280 20, 445 62 C 610 104, 610 195, 755 158 C 900 120, 950 110, 1180 110"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-[var(--text-primary)]"
              />

              {/* Circular Nodes along the wave */}
              {WAVE_NODES.map((node, idx) => (
                <g key={idx}>
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="14"
                    className="fill-[var(--bg-primary)] stroke-[var(--text-primary)]"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx={node.cx}
                    cy={node.cy}
                    r="5"
                    className="fill-[var(--text-primary)]"
                  />
                  <text
                    x={node.cx}
                    y={node.cy - 24}
                    textAnchor="middle"
                    className="fill-[var(--text-secondary)] font-mono text-[11px] tracking-widest"
                  >
                    0{idx + 1}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {/* 4 Horizontal Cards Aligned Under Each Wave Node */}
          <div className="grid grid-cols-4 gap-6">
            {profile.experience.items.map((item, idx) => (
              <motion.article
                key={item.id}
                id={item.isFreelance ? "freelance" : undefined}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/45 p-6 transition-colors duration-300 hover:border-[var(--border-strong)]"
              >
                <div>
                  {/* Date & Badges */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-wider text-[var(--text-secondary)]">
                      {item.date}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {item.badges.map((badge) => {
                        const isHighlighted =
                          badge === "Current role" || badge === "Ongoing";
                        return (
                          <span
                            key={badge}
                            className={cn(
                              "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium tracking-tight",
                              isHighlighted
                                ? "border-[var(--chip-filled-bg)] bg-[var(--chip-filled-bg)] text-[var(--chip-filled-text)]"
                                : "border-[var(--border-line)] text-[var(--text-secondary)]"
                            )}
                          >
                            {badge}
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Role & Organization */}
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {item.organization} • {item.location}
                  </p>

                  <p className="mt-3.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.description}
                  </p>
                </div>

                {/* Highlights */}
                <ul className="mt-5 space-y-1.5 border-t border-[var(--border-line)] pt-4 text-[11px] leading-snug text-[var(--text-primary)]/90">
                  {item.highlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-primary)]" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* MOBILE / TABLET: Vertical Self-Drawing Wavy Timeline */}
        <div className="relative lg:hidden">
          {/* Vertical Wavy SVG Line */}
          <svg
            viewBox="0 0 40 800"
            preserveAspectRatio="none"
            className="pointer-events-none absolute top-0 bottom-0 left-2 h-full w-8"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M 20 0 Q 36 100, 20 200 T 20 400 T 20 600 T 20 800"
              stroke="currentColor"
              strokeOpacity="0.18"
              strokeWidth="2"
              strokeDasharray="4 6"
            />
            <path
              ref={verticalWaveRef}
              d="M 20 0 Q 36 100, 20 200 T 20 400 T 20 600 T 20 800"
              stroke="currentColor"
              strokeWidth="2.5"
              className="text-[var(--text-primary)]"
            />
          </svg>

          <div className="space-y-8 pl-12">
            {profile.experience.items.map((item, idx) => (
              <motion.article
                key={item.id}
                id={item.isFreelance ? "freelance-mobile" : undefined}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/50 p-5"
              >
                {/* Circular Node on the Vertical Wave */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[34px] flex h-4 w-4 items-center justify-center rounded-full border border-[var(--text-primary)] bg-[var(--bg-primary)]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    {item.date}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.badges.map((badge) => {
                      const isHighlighted =
                        badge === "Current role" || badge === "Ongoing";
                      return (
                        <span
                          key={badge}
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[10px]",
                            isHighlighted
                              ? "border-[var(--chip-filled-bg)] bg-[var(--chip-filled-bg)] text-[var(--chip-filled-text)]"
                              : "border-[var(--border-line)] text-[var(--text-secondary)]"
                          )}
                        >
                          {badge}
                        </span>
                      );
                    })}
                  </div>
                </div>

                <h3 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                  {item.organization} • {item.location}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
