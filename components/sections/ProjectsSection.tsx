"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, FolderOpen, X, CheckCircle2, Cpu } from "lucide-react";
import { profile, type ProjectItem } from "@/data/profile";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * Interactive 3D Folder Card:
 * Hovering or clicking opens the 3D front folder cover along its bottom hinge
 * (`rotateX(-34deg)`) while the 3 internal technical specification sheets fan
 * upwards and outward in 3D perspective space.
 */
function FolderCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  index: number;
  onOpenCaseStudy: (proj: ProjectItem) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group flex flex-col justify-between rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/45 p-6 transition-colors duration-300 hover:border-[var(--border-strong)] sm:p-8"
    >
      {/* Top Meta Bar */}
      <div>
        <div className="mb-6 flex items-center justify-between font-mono text-xs text-[var(--text-secondary)]">
          <span>
            FOLDER // {project.index} — {project.year}
          </span>
          <span className="rounded-full border border-[var(--border-line)] px-2.5 py-0.5 text-[10px] tracking-wider uppercase">
            {project.category}
          </span>
        </div>

        {/* 3D Interactive Folder Stage */}
        <div
          onMouseEnter={() => setIsOpen(true)}
          onMouseLeave={() => setIsOpen(false)}
          onClick={() => setIsOpen((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setIsOpen((prev) => !prev);
            }
          }}
          role="button"
          tabIndex={0}
          aria-expanded={isOpen}
          aria-label={`${project.title} interactive 3D project folder. Hover or press Enter to fan out technical specification sheets.`}
          data-cursor="interactive"
          className="perspective-1200 relative mx-auto my-4 flex h-64 w-full max-w-[390px] cursor-pointer items-end justify-center pt-10 pb-3 select-none"
        >
          <div className="preserve-3d relative h-44 w-full">
            {/* Folder Back Plate + Top Left Tab */}
            <div className="absolute inset-0 rounded-xl border border-[var(--folder-border)] bg-[var(--folder-back)] shadow-inner">
              <div className=" -top-3.5 left-4 absolute h-4 w-28 rounded-t-lg border-t border-r border-l border-[var(--folder-border)] bg-[var(--folder-back)] px-3 py-0.5 font-mono text-[9px] tracking-widest text-[var(--text-secondary)] uppercase">
                {project.id}
              </div>
            </div>

            {/* 3 Fanning Document Sheets Inside the Folder */}
            {project.sheets.map((sheet, sheetIndex) => {
              // Sheet 0 = left/back, Sheet 1 = middle, Sheet 2 = right/front
              const openTransforms = [
                "translate3d(-18px, -74px, 12px) rotateZ(-7deg)",
                "translate3d(0px, -88px, 26px) rotateZ(0.5deg)",
                "translate3d(18px, -68px, 40px) rotateZ(7.5deg)",
              ];
              const closedTransforms = [
                "translate3d(-4px, -10px, 4px) rotateZ(-1.5deg)",
                "translate3d(0px, -14px, 8px) rotateZ(0deg)",
                "translate3d(4px, -8px, 12px) rotateZ(1.5deg)",
              ];

              return (
                <div
                  key={sheet.title}
                  style={{
                    transform: isOpen
                      ? openTransforms[sheetIndex]
                      : closedTransforms[sheetIndex],
                    transition:
                      "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.55s ease",
                  }}
                  className=" absolute inset-x-4 top-2 h-36 rounded-lg border border-black/15 bg-[var(--surface-sheet)] p-3 text-[var(--surface-sheet-text)] shadow-[0_10px_28px_rgba(0,0,0,0.35)]"
                >
                  <div className="flex items-center justify-between border-b border-black/15 pb-1.5">
                    <span className="font-mono text-[9px] font-bold tracking-wider uppercase">
                      {sheet.title}
                    </span>
                    <span className="rounded bg-black px-1.5 py-0.5 font-mono text-[8px] font-semibold text-white">
                      {sheet.metric}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[8px] text-neutral-500">
                    {sheet.subtitle}
                  </p>
                  <div className="mt-2 space-y-1 font-mono text-[8.5px] leading-tight text-neutral-800">
                    {sheet.lines.map((line, i) => (
                      <p key={i} className="truncate">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Folder Front Flap (Hinged at the bottom, tilts open in 3D on hover/click) */}
            <div
              style={{
                transformOrigin: "bottom center",
                transform: isOpen
                  ? "rotateX(-36deg) translateZ(48px)"
                  : "rotateX(0deg) translateZ(20px)",
                transition: "transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              className="absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--folder-border)] bg-[var(--folder-front)] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                  ARCHIVE // {project.index}
                </span>
                <FolderOpen className="h-4 w-4 text-[var(--text-secondary)]" />
              </div>

              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                  {isOpen ? "SPEC SHEETS EXPANDED" : "HOVER OR CLICK TO INSPECT"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Caption & Tech Stack Tags Below the 3D Folder */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              {project.title}.
            </h3>
            <span className="font-mono text-xs text-[var(--text-secondary)]">
              {project.sheets[0].metric}
            </span>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-[var(--border-line)] bg-[var(--bg-primary)]/60 px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Action Links: "View project ↗" / "Read case study ↗" */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-line)] pt-4">
        <a
          href={project.projectUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="interactive"
          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-tight text-[var(--text-primary)] underline-offset-4 transition-opacity hover:underline hover:opacity-80"
        >
          <span>View project ↗</span>
        </a>

        <button
          type="button"
          onClick={() => onOpenCaseStudy(project)}
          data-cursor="interactive"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
        >
          <span>Read case study ↗</span>
        </button>
      </div>
    </motion.article>
  );
}

/**
 * Section 3 — Featured Projects:
 * - Heading + short description + "GitHub ↗"
 * - 4 interactive 3D folder cards (Workflow Automation, SmartOps, ResumeLens, CRIS)
 * - Case study drawer/modal for deep architectural inspection
 */
export function ProjectsSection() {
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="relative w-full border-b border-[var(--border-line)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Heading + Description + "GitHub ↗" */}
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--border-line)] pb-10 md:flex-row md:items-end">
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[var(--text-secondary)] uppercase">
              03 // SELECTED SYSTEMS
            </p>
            <SplitHeading text={profile.projects.heading} />
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {profile.projects.description}
            </p>
          </div>

          <MagneticButton
            href={profile.projects.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[var(--border-strong)] bg-transparent px-6 py-3 text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
          >
            <span>{profile.projects.githubLabel}</span>
          </MagneticButton>
        </div>

        {/* 4 Interactive 3D Folder Cards Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {profile.projects.items.map((project, idx) => (
            <FolderCard
              key={project.id}
              project={project}
              index={idx}
              onOpenCaseStudy={(proj) => setActiveCaseStudy(proj)}
            />
          ))}
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCaseStudy(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 text-[var(--text-primary)] shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border-line)] pb-5">
                <div>
                  <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                    CASE STUDY // {activeCaseStudy.index} • {activeCaseStudy.year}
                  </p>
                  <h3
                    id="case-study-title"
                    className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl"
                  >
                    {activeCaseStudy.title}.
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  aria-label="Close case study"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                    Problem & System Overview
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                    {activeCaseStudy.caseStudySummary}
                  </p>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                    <Cpu className="h-3.5 w-3.5" />
                    <span>Technical Architecture</span>
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-secondary)]">
                    {activeCaseStudy.architecture.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="flex items-center gap-2 font-mono text-xs tracking-wider text-[var(--text-secondary)] uppercase">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Verified Production Outcomes</span>
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-primary)]">
                    {activeCaseStudy.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-primary)]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-line)] pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {activeCaseStudy.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-line)] px-3 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={activeCaseStudy.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--chip-filled-bg)] px-5 py-2.5 text-xs font-semibold text-[var(--chip-filled-text)] transition-opacity hover:opacity-85"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
