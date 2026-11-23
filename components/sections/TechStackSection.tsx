"use client";

import React from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { TechClusterCanvasWrapper } from "@/components/three/CanvasWrapper";
import { cn } from "@/lib/utils";

/**
 * Section 2 — Tech Stack:
 * - Floating 3D cluster of geometric shapes and tech icons (drei <Float>, <Text3D>)
 * - Three columns with thin 1px divider lines and pill chips (some filled white, some outlined):
 *   1. AI & Machine Learning
 *   2. Languages & Frameworks
 *   3. Tools, Databases & Cloud
 * - Chips stagger in on scroll; hover lifts and inverts them.
 */
export function TechStackSection() {
  return (
    <section
      id="skills"
      aria-label="Tech Stack and Skills"
      className="relative w-full border-b border-[var(--border-line)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header + Floating 3D Cluster */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--border-line)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[var(--text-secondary)] uppercase">
              02 // CAPABILITIES & ARCHITECTURE
            </p>
            <SplitHeading text={profile.techStack.heading} />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {profile.techStack.description}
            </p>
          </div>

          {/* 3D Floating Cluster (<Float>, <Text3D>) */}
          <div className="lg:col-span-5">
            <TechClusterCanvasWrapper />
          </div>
        </div>

        {/* Three Columns with 1px Divider Lines */}
        <div className="grid grid-cols-1 divide-y divide-[var(--border-line)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {profile.techStack.categories.map((category, colIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: colIdx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={cn(
                "py-10",
                colIdx === 0 && "lg:pr-8",
                colIdx === 1 && "lg:px-8",
                colIdx === 2 && "lg:pl-8"
              )}
            >
              <p className="font-mono text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                {category.subtitle}
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {category.title}
              </h3>

              {/* Pill Chips Container */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {category.items.map((chip, chipIdx) => (
                  <motion.span
                    key={chip.name}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.38,
                      delay: colIdx * 0.08 + chipIdx * 0.035,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    whileHover={{ y: -3, scale: 1.02 }}
                    data-cursor="interactive"
                    className={cn(
                      "inline-flex cursor-default items-center rounded-full border px-3.5 py-1.5 text-xs font-medium tracking-tight transition-colors duration-250 select-none",
                      chip.featured
                        ? "border-[var(--chip-filled-bg)] bg-[var(--chip-filled-bg)] text-[var(--chip-filled-text)] hover:bg-transparent hover:text-[var(--text-primary)]"
                        : "border-[var(--border-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--chip-filled-bg)] hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                    )}
                  >
                    {chip.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
