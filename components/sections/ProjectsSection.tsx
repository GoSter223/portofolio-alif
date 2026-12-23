"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  X,
  CheckCircle2,
  Cpu,
  Layers,
  Maximize2,
} from "lucide-react";
import { profile, type ProjectItem, type ProjectSheet } from "@/data/profile";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useSmoothScroll } from "@/components/ui/SmoothScrollProvider";

/**
 * Monochrome Visual Mockup Renderer for each Archive Slide/Image.
 * Renders distinct high-contrast architectural visuals (Node Graph, Telemetry Chart,
 * Split-Pane Document Inspector) so every sheet extracted from the archive looks like
 * a real monochrome system screenshot.
 */
function ProjectVisualScreen({
  project,
  sheet,
  slideIndex,
  compact = false,
}: {
  project: ProjectItem;
  sheet: ProjectSheet;
  slideIndex: number;
  compact?: boolean;
}) {
  if (compact) {
    // Thumbnail preview shown peeking inside the 3D folder
    return (
      <div className="relative h-14 w-full overflow-hidden rounded border border-black/20 bg-[#141414] text-[#f5f5f5]">
        <svg
          viewBox="0 0 320 90"
          className="h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <rect width="320" height="90" fill="#141414" />
          {/* Grid lines */}
          <path
            d="M 0 30 H 320 M 0 60 H 320 M 80 0 V 90 M 160 0 V 90 M 240 0 V 90"
            stroke="#ffffff"
            strokeOpacity="0.07"
            strokeWidth="1"
          />
          {slideIndex === 0 && (
            <>
              {/* Node Graph Thumbnail */}
              <rect x="24" y="28" width="54" height="32" rx="5" stroke="#f5f5f5" strokeWidth="1.5" fill="#222" />
              <rect x="132" y="20" width="58" height="48" rx="6" stroke="#f5f5f5" strokeWidth="1.5" fill="#2c2c2c" />
              <rect x="242" y="28" width="54" height="32" rx="5" stroke="#f5f5f5" strokeWidth="1.5" fill="#222" />
              <path d="M 78 44 H 132 M 190 44 H 242" stroke="#f5f5f5" strokeWidth="1.5" strokeDasharray="3 3" />
              <circle cx="105" cy="44" r="3" fill="#f5f5f5" />
              <circle cx="216" cy="44" r="3" fill="#f5f5f5" />
            </>
          )}
          {slideIndex === 1 && (
            <>
              {/* Telemetry Waveform & Bars Thumbnail */}
              <polyline
                points="18,68 58,42 96,54 140,22 184,36 226,18 268,30 302,14"
                stroke="#f5f5f5"
                strokeWidth="2"
                fill="none"
              />
              <rect x="30" y="56" width="14" height="22" fill="#f5f5f5" fillOpacity="0.3" />
              <rect x="75" y="46" width="14" height="32" fill="#f5f5f5" fillOpacity="0.45" />
              <rect x="120" y="34" width="14" height="44" fill="#f5f5f5" fillOpacity="0.6" />
              <rect x="165" y="28" width="14" height="50" fill="#f5f5f5" fillOpacity="0.75" />
              <rect x="210" y="22" width="14" height="56" fill="#f5f5f5" fillOpacity="0.9" />
              <rect x="255" y="16" width="14" height="62" fill="#f5f5f5" />
            </>
          )}
          {slideIndex === 2 && (
            <>
              {/* Split Console / Matrix Thumbnail */}
              <rect x="18" y="14" width="132" height="62" rx="4" stroke="#f5f5f5" strokeOpacity="0.5" fill="#1e1e1e" />
              <line x1="28" y1="28" x2="110" y2="28" stroke="#f5f5f5" strokeWidth="2" />
              <line x1="28" y1="42" x2="136" y2="42" stroke="#9a9a9a" strokeWidth="1.5" />
              <line x1="28" y1="54" x2="96" y2="54" stroke="#9a9a9a" strokeWidth="1.5" />
              <circle cx="232" cy="45" r="24" stroke="#f5f5f5" strokeWidth="2.5" strokeDasharray="110 30" />
              <text x="232" y="49" textAnchor="middle" fill="#f5f5f5" fontSize="10" fontFamily="monospace">
                99.8%
              </text>
            </>
          )}
        </svg>
      </div>
    );
  }

  // Full-size High-Detail Monochrome Screen inside the Extracted Popup
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/20 bg-[#0e0e0e] text-[#f5f5f5] shadow-2xl">
      {/* Window Chrome Bar */}
      <div className="flex items-center justify-between border-b border-white/15 bg-[#171717] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-2 font-mono text-[11px] tracking-wider text-[#d4d4d4]">
            {project.id.toUpperCase()} {"//"} {sheet.title}
          </span>
        </div>
        <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-white">
          {sheet.metric}
        </span>
      </div>

      {/* Main Graphic Canvas */}
      <div className="relative flex h-[calc(100%-2.5rem)] w-full flex-col justify-between p-5 sm:p-7">
        <svg
          viewBox="0 0 800 360"
          className="h-full w-full"
          fill="none"
          aria-label={`${project.title} — ${sheet.title} visual preview`}
        >
          <defs>
            <pattern
              id={`popupGrid-${project.id}-${slideIndex}`}
              width="32"
              height="32"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 32 0 L 0 0 0 32"
                fill="none"
                stroke="#ffffff"
                strokeWidth="0.6"
                strokeOpacity="0.08"
              />
            </pattern>
          </defs>

          <rect
            width="800"
            height="360"
            fill={`url(#popupGrid-${project.id}-${slideIndex})`}
          />

          {slideIndex === 0 && (
            <>
              {/* Slide 1: System Architecture & Pipeline Node Graph */}
              <g>
                {/* Node 1: Ingestion */}
                <rect
                  x="36"
                  y="95"
                  width="170"
                  height="150"
                  rx="12"
                  fill="#171717"
                  stroke="#f5f5f5"
                  strokeWidth="1.5"
                />
                <text
                  x="56"
                  y="128"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  STAGE 01 // INGEST
                </text>
                <text
                  x="56"
                  y="154"
                  fill="#f5f5f5"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  fontSize="15"
                >
                  Input Stream
                </text>
                <rect x="56" y="172" width="130" height="8" rx="4" fill="#333" />
                <rect x="56" y="172" width="108" height="8" rx="4" fill="#f5f5f5" />
                <text
                  x="56"
                  y="206"
                  fill="#a3a3a3"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  {project.tags[0]} • {project.tags[1]}
                </text>

                {/* Connector 1 -> 2 */}
                <path
                  d="M 206 170 C 250 170, 260 120, 305 120"
                  stroke="#f5f5f5"
                  strokeWidth="2"
                />
                <path
                  d="M 206 170 C 250 170, 260 225, 305 225"
                  stroke="#9a9a9a"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                />
                <circle cx="256" cy="170" r="5" fill="#f5f5f5" />

                {/* Node 2A: Core Orchestrator */}
                <rect
                  x="305"
                  y="56"
                  width="200"
                  height="115"
                  rx="12"
                  fill="#222222"
                  stroke="#f5f5f5"
                  strokeWidth="2"
                />
                <text
                  x="325"
                  y="86"
                  fill="#d4d4d4"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  STAGE 02 // CORE ENGINE
                </text>
                <text
                  x="325"
                  y="112"
                  fill="#ffffff"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  fontSize="16"
                >
                  {sheet.title}
                </text>
                <text
                  x="325"
                  y="140"
                  fill="#bdbdbd"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  {sheet.lines[0]}
                </text>

                {/* Node 2B: Verifier Gate */}
                <rect
                  x="305"
                  y="192"
                  width="200"
                  height="105"
                  rx="12"
                  fill="#161616"
                  stroke="#a3a3a3"
                  strokeWidth="1.2"
                />
                <text
                  x="325"
                  y="222"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  GUARDRAIL // VERIFY
                </text>
                <text
                  x="325"
                  y="248"
                  fill="#e5e5e5"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  {sheet.lines[1]}
                </text>
                <text
                  x="325"
                  y="272"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  {sheet.lines[2]}
                </text>

                {/* Connector 2 -> 3 */}
                <path
                  d="M 505 115 C 548 115, 555 170, 595 170"
                  stroke="#f5f5f5"
                  strokeWidth="2"
                />
                <path
                  d="M 505 242 C 548 242, 555 170, 595 170"
                  stroke="#f5f5f5"
                  strokeWidth="1.5"
                />
                <circle cx="595" cy="170" r="5" fill="#f5f5f5" />

                {/* Node 3: Output Metric Card */}
                <rect
                  x="595"
                  y="95"
                  width="170"
                  height="150"
                  rx="12"
                  fill="#f5f5f5"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
                <text
                  x="615"
                  y="128"
                  fill="#525252"
                  fontFamily="monospace"
                  fontSize="11"
                  fontWeight="bold"
                >
                  VERIFIED OUTPUT
                </text>
                <text
                  x="615"
                  y="172"
                  fill="#121212"
                  fontFamily="sans-serif"
                  fontWeight="900"
                  fontSize="24"
                >
                  {sheet.metric}
                </text>
                <text
                  x="615"
                  y="202"
                  fill="#404040"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  STATUS: PRODUCTION
                </text>
                <rect x="615" y="216" width="128" height="6" rx="3" fill="#171717" />
              </g>
            </>
          )}

          {slideIndex === 1 && (
            <>
              {/* Slide 2: Benchmark & Latency Telemetry Dashboard */}
              <g>
                {/* Left Telemetry Chart Panel */}
                <rect
                  x="34"
                  y="36"
                  width="465"
                  height="284"
                  rx="12"
                  fill="#151515"
                  stroke="#f5f5f5"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                />
                <text
                  x="58"
                  y="72"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  TELEMETRY // {sheet.subtitle.toUpperCase()}
                </text>
                <text
                  x="58"
                  y="102"
                  fill="#f5f5f5"
                  fontFamily="sans-serif"
                  fontWeight="bold"
                  fontSize="20"
                >
                  {sheet.title} — {sheet.metric}
                </text>

                {/* Area Curve */}
                <path
                  d="M 58 265 L 120 220 L 185 232 L 250 175 L 315 188 L 380 140 L 455 122 L 455 280 L 58 280 Z"
                  fill="#ffffff"
                  fillOpacity="0.1"
                />
                <polyline
                  points="58,265 120,220 185,232 250,175 315,188 380,140 455,122"
                  fill="none"
                  stroke="#f5f5f5"
                  strokeWidth="3"
                />
                {[
                  [58, 265],
                  [120, 220],
                  [185, 232],
                  [250, 175],
                  [315, 188],
                  [380, 140],
                  [455, 122],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="5"
                    fill="#141414"
                    stroke="#f5f5f5"
                    strokeWidth="2.5"
                  />
                ))}

                {/* Right KPI Cards */}
                <rect
                  x="522"
                  y="36"
                  width="244"
                  height="132"
                  rx="12"
                  fill="#202020"
                  stroke="#f5f5f5"
                  strokeWidth="1.5"
                />
                <text
                  x="544"
                  y="70"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  BENCHMARK DELTA
                </text>
                <text
                  x="544"
                  y="114"
                  fill="#ffffff"
                  fontFamily="sans-serif"
                  fontWeight="800"
                  fontSize="30"
                >
                  {sheet.metric}
                </text>
                <text
                  x="544"
                  y="144"
                  fill="#bdbdbd"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  {sheet.lines[0]}
                </text>

                <rect
                  x="522"
                  y="188"
                  width="244"
                  height="132"
                  rx="12"
                  fill="#151515"
                  stroke="#f5f5f5"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                />
                <text
                  x="544"
                  y="220"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  VERIFICATION LOG
                </text>
                <text
                  x="544"
                  y="250"
                  fill="#e5e5e5"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  {sheet.lines[1]}
                </text>
                <text
                  x="544"
                  y="278"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  {sheet.lines[2]}
                </text>
              </g>
            </>
          )}

          {slideIndex >= 2 && (
            <>
              {/* Slide 3: Production Audit & Live Execution Console */}
              <g>
                <rect
                  x="36"
                  y="36"
                  width="480"
                  height="286"
                  rx="12"
                  fill="#141414"
                  stroke="#f5f5f5"
                  strokeOpacity="0.4"
                  strokeWidth="1.5"
                />
                <text
                  x="60"
                  y="72"
                  fill="#9a9a9a"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  PRODUCTION TRACE // {sheet.title}
                </text>
                <line
                  x1="60"
                  y1="88"
                  x2="490"
                  y2="88"
                  stroke="#ffffff"
                  strokeOpacity="0.12"
                />

                {sheet.lines.map((line, idx) => (
                  <g key={idx} transform={`translate(60, ${124 + idx * 54})`}>
                    <rect
                      x="0"
                      y="-20"
                      width="430"
                      height="38"
                      rx="6"
                      fill="#1e1e1e"
                      stroke="#ffffff"
                      strokeOpacity="0.15"
                    />
                    <text
                      x="14"
                      y="4"
                      fill="#f5f5f5"
                      fontFamily="monospace"
                      fontSize="12"
                    >
                      {`0${idx + 1} > ${line}`}
                    </text>
                  </g>
                ))}

                {/* Right Radial Gauge Panel */}
                <rect
                  x="538"
                  y="36"
                  width="226"
                  height="286"
                  rx="12"
                  fill="#1b1b1b"
                  stroke="#f5f5f5"
                  strokeWidth="1.5"
                />
                <circle
                  cx="651"
                  cy="148"
                  r="64"
                  stroke="#333333"
                  strokeWidth="10"
                />
                <circle
                  cx="651"
                  cy="148"
                  r="64"
                  stroke="#f5f5f5"
                  strokeWidth="10"
                  strokeDasharray="365 60"
                  strokeLinecap="round"
                />
                <text
                  x="651"
                  y="154"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontFamily="sans-serif"
                  fontWeight="800"
                  fontSize="18"
                >
                  {sheet.metric}
                </text>
                <text
                  x="651"
                  y="252"
                  textAnchor="middle"
                  fill="#d4d4d4"
                  fontFamily="monospace"
                  fontSize="11"
                >
                  {sheet.subtitle}
                </text>
                <text
                  x="651"
                  y="276"
                  textAnchor="middle"
                  fill="#8a8a8a"
                  fontFamily="monospace"
                  fontSize="10"
                >
                  VERIFIED SLA • {project.year}
                </text>
              </g>
            </>
          )}
        </svg>
      </div>
    </div>
  );
}

/**
 * Interactive 3D Folder Card:
 * - Hovering opens the 3D folder flap (`rotateX(-38deg)`) and fans out the 3 visual cards inside.
 * - Clicking triggers an extraction animation where the visual cards fly out of the folder
 *   and open as an interactive Popup Carousel with Left/Right navigation buttons!
 */
function FolderCard({
  project,
  index,
  onExtractArchive,
  onOpenCaseStudy,
}: {
  project: ProjectItem;
  index: number;
  onExtractArchive: (proj: ProjectItem, initialSlide?: number) => void;
  onOpenCaseStudy: (proj: ProjectItem) => void;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);

  const handleFolderClick = (initialSlide = 0) => {
    if (isExtracting) return;
    setIsExtracting(true);
    setTimeout(() => {
      onExtractArchive(project, initialSlide);
      setTimeout(() => setIsExtracting(false), 350);
    }, 220);
  };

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
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={() => handleFolderClick(0)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleFolderClick(0);
            }
          }}
          role="button"
          tabIndex={0}
          aria-expanded={isHovered || isExtracting}
          aria-label={`Open ${project.title} archive gallery popup`}
          data-cursor="interactive"
          className="perspective-1200 relative mx-auto my-4 flex h-68 w-full max-w-[400px] cursor-pointer items-end justify-center pt-12 pb-3 select-none"
        >
          <div className="preserve-3d relative h-44 w-full">
            {/* Folder Back Plate + Top Left Tab */}
            <div className="absolute inset-0 rounded-xl border border-[var(--folder-border)] bg-[var(--folder-back)] shadow-inner">
              <div className="absolute -top-3.5 left-4 h-4 w-28 rounded-t-lg border-t border-r border-l border-[var(--folder-border)] bg-[var(--folder-back)] px-3 py-0.5 font-mono text-[9px] tracking-widest text-[var(--text-secondary)] uppercase">
                {project.id}
              </div>
            </div>

            {/* 3 Visual Image Cards Inside the Folder that Fan Out & Fly Out on Click */}
            {project.sheets.map((sheet, sheetIndex) => (
              <div
                key={sheet.title}
                data-sheet={sheetIndex}
                data-open={isHovered ? "true" : "false"}
                data-extracting={isExtracting ? "true" : "false"}
                onClick={(e) => {
                  e.stopPropagation();
                  handleFolderClick(sheetIndex);
                }}
                className="folder-sheet absolute inset-x-4 top-1.5 h-38 rounded-lg border border-black/20 bg-[var(--surface-sheet)] p-2.5 text-[var(--surface-sheet-text)] shadow-[0_12px_30px_rgba(0,0,0,0.42)]"
              >
                <div className="mb-1.5 flex items-center justify-between border-b border-black/15 pb-1">
                  <span className="font-mono text-[9px] font-bold tracking-wider uppercase">
                    0{sheetIndex + 1} {"//"} {sheet.title}
                  </span>
                  <span className="rounded bg-black px-1.5 py-0.5 font-mono text-[8px] font-semibold text-white">
                    {sheet.metric}
                  </span>
                </div>

                {/* Embedded Visual Graphic Preview inside each Folder Sheet */}
                <ProjectVisualScreen
                  project={project}
                  sheet={sheet}
                  slideIndex={sheetIndex}
                  compact
                />

                <div className="mt-1.5 flex items-center justify-between font-mono text-[8px] text-neutral-600">
                  <span className="truncate">{sheet.subtitle}</span>
                  <span className="font-semibold text-black">
                    VIEW SLIDE ↗
                  </span>
                </div>
              </div>
            ))}

            {/* Folder Front Flap (Hinged at bottom, tilts open in 3D on hover/click) */}
            <div
              data-open={isHovered ? "true" : "false"}
              data-extracting={isExtracting ? "true" : "false"}
              className="folder-flap absolute inset-0 flex flex-col justify-between rounded-xl border border-[var(--folder-border)] bg-[var(--folder-front)] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                  ARCHIVE // {project.index}
                </span>
                <div className="flex items-center gap-1.5 text-[var(--text-secondary)]">
                  <span className="font-mono text-[9px] tracking-wider uppercase">
                    3 SLIDES
                  </span>
                  <FolderOpen className="h-4 w-4" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                  <Maximize2 className="h-3 w-3" />
                  <span>
                    {isHovered
                      ? "CLICK TO EXTRACT & VIEW GALLERY"
                      : "HOVER OR CLICK TO INSPECT"}
                  </span>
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

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleFolderClick(0)}
            data-cursor="interactive"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-line)] bg-[var(--bg-primary)]/70 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Open gallery</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            data-cursor="interactive"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
          >
            <span>Read case study ↗</span>
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/**
 * Section 3 — Featured Projects:
 * - Heading + short description + "GitHub ↗"
 * - 4 interactive 3D folder cards (Workflow Automation, SmartOps, ResumeLens, CRIS)
 * - Clicking any archive folder animates the internal visual sheets out into a
 *   full interactive Popup Carousel with Left (`←`) and Right (`→`) navigation buttons
 * - Also includes the Case Study modal for architectural deep-dives
 */
export function ProjectsSection() {
  const { lockScroll, unlockScroll } = useSmoothScroll();
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(
    null
  );
  const [galleryPopup, setGalleryPopup] = useState<{
    project: ProjectItem;
    slideIndex: number;
    direction: number;
  } | null>(null);

  const isModalOpen = Boolean(galleryPopup || activeCaseStudy);

  // Lock background page & Lenis smooth scroll while a project popup/modal is open
  useEffect(() => {
    if (isModalOpen) {
      lockScroll();
    } else {
      unlockScroll();
    }
    return () => {
      unlockScroll();
    };
  }, [isModalOpen, lockScroll, unlockScroll]);

  const handleOpenGallery = useCallback(
    (project: ProjectItem, initialSlide = 0) => {
      setGalleryPopup({
        project,
        slideIndex: initialSlide,
        direction: 0,
      });
    },
    []
  );

  const handlePrevSlide = useCallback(() => {
    setGalleryPopup((prev) => {
      if (!prev) return null;
      const total = prev.project.sheets.length;
      return {
        ...prev,
        slideIndex: (prev.slideIndex - 1 + total) % total,
        direction: -1,
      };
    });
  }, []);

  const handleNextSlide = useCallback(() => {
    setGalleryPopup((prev) => {
      if (!prev) return null;
      const total = prev.project.sheets.length;
      return {
        ...prev,
        slideIndex: (prev.slideIndex + 1) % total,
        direction: 1,
      };
    });
  }, []);

  // Keyboard navigation (ArrowLeft, ArrowRight, Escape) for the Archive Popup
  useEffect(() => {
    if (!galleryPopup && !activeCaseStudy) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGalleryPopup(null);
        setActiveCaseStudy(null);
      } else if (galleryPopup && e.key === "ArrowLeft") {
        handlePrevSlide();
      } else if (galleryPopup && e.key === "ArrowRight") {
        handleNextSlide();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [galleryPopup, activeCaseStudy, handlePrevSlide, handleNextSlide]);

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
              onExtractArchive={handleOpenGallery}
              onOpenCaseStudy={(proj) => setActiveCaseStudy(proj)}
            />
          ))}
        </div>
      </div>

      {/* ====================================================================
          EXTRACTED ARCHIVE GALLERY POPUP (Cards fly out of folder + Left/Right navigation)
          ==================================================================== */}
      <AnimatePresence>
        {galleryPopup && (
          <motion.div
            key="archive-gallery-backdrop"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => setGalleryPopup(null)}
            className="fixed inset-0 z-[105] flex items-center justify-center bg-black/85 p-3 backdrop-blur-xl sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${galleryPopup.project.title} extracted archive gallery`}
          >
            {/* Main Popup Container emerging from the folder below */}
            <motion.div
              data-lenis-prevent
              initial={{ opacity: 0, y: 190, scale: 0.65, rotateX: 18 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              exit={{ opacity: 0, y: 140, scale: 0.78 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 24,
                mass: 0.8,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--text-primary)] shadow-[0_30px_90px_rgba(0,0,0,0.75)]"
            >
              {/* Top Header Bar */}
              <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-line)] bg-[var(--bg-elevated)] px-5 py-3.5 sm:px-7">
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--bg-primary)] font-mono text-xs font-bold">
                    {galleryPopup.project.index}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold tracking-tight sm:text-base">
                      {galleryPopup.project.title} — Archive Gallery
                    </h3>
                    <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--text-secondary)] uppercase">
                      EXTRACTED FROM FOLDER {"//"} SLIDE 0
                      {galleryPopup.slideIndex + 1} OF 0
                      {galleryPopup.project.sheets.length}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="hidden font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase sm:inline">
                    USE ← / → KEYS
                  </span>
                  <button
                    type="button"
                    onClick={() => setGalleryPopup(null)}
                    aria-label="Close archive popup"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--bg-primary)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Center Stage: Fanned Background Archive Cards + Active Visual Slide + Left/Right Controls */}
              <div
                data-lenis-prevent
                className="relative flex min-h-0 flex-1 flex-col justify-between overflow-y-auto overscroll-contain px-4 py-6 sm:px-10 sm:py-8"
              >
                <div className="relative mx-auto flex w-full max-w-3xl items-center justify-center">
                  {/* Decorative Fanned Ghost Cards Behind the Active Slide (representing the other sheets extracted from the folder) */}
                  <motion.div
                    initial={{ opacity: 0, y: 120, rotateZ: 0 }}
                    animate={{ opacity: 0.35, y: -6, rotateZ: -3.2, scale: 0.95 }}
                    transition={{ delay: 0.08, type: "spring", stiffness: 200, damping: 20 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border border-white/20 bg-[#1a1a1a]"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 120, rotateZ: 0 }}
                    animate={{ opacity: 0.35, y: 6, rotateZ: 3.2, scale: 0.95 }}
                    transition={{ delay: 0.12, type: "spring", stiffness: 200, damping: 20 }}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border border-white/20 bg-[#1a1a1a]"
                  />

                  {/* Left Navigation Button */}
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous project slide"
                    data-cursor="interactive"
                    className="absolute top-1/2 -left-2 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 text-[var(--text-primary)] shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)] sm:-left-6 sm:h-12 sm:w-12"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  {/* Animated Active Slide Card */}
                  <div className="relative z-20 w-full overflow-hidden">
                    <AnimatePresence mode="wait" initial={false}>
                      {(() => {
                        const activeSheet =
                          galleryPopup.project.sheets[galleryPopup.slideIndex];
                        return (
                          <motion.div
                            key={`${galleryPopup.project.id}-slide-${galleryPopup.slideIndex}`}
                            initial={{
                              opacity: 0,
                              x:
                                galleryPopup.direction === 0
                                  ? 0
                                  : galleryPopup.direction > 0
                                    ? 90
                                    : -90,
                              y: galleryPopup.direction === 0 ? 60 : 0,
                              scale: 0.94,
                            }}
                            animate={{
                              opacity: 1,
                              x: 0,
                              y: 0,
                              scale: 1,
                            }}
                            exit={{
                              opacity: 0,
                              x: galleryPopup.direction >= 0 ? -90 : 90,
                              scale: 0.94,
                            }}
                            transition={{
                              type: "spring",
                              stiffness: 280,
                              damping: 26,
                            }}
                            className="w-full"
                          >
                            {/* Visual Image / Screen Display */}
                            <ProjectVisualScreen
                              project={galleryPopup.project}
                              sheet={activeSheet}
                              slideIndex={galleryPopup.slideIndex}
                            />

                            {/* Slide Caption & Specs Underneath the Visual */}
                            <div className="mt-5 rounded-xl border border-[var(--border-line)] bg-[var(--bg-primary)]/80 p-4 sm:p-5">
                              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-line)] pb-3">
                                <div>
                                  <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                                    {activeSheet.subtitle}
                                  </span>
                                  <h4 className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                                    {activeSheet.title}
                                  </h4>
                                </div>
                                <span className="rounded-full bg-[var(--chip-filled-bg)] px-3.5 py-1 font-mono text-xs font-bold text-[var(--chip-filled-text)]">
                                  {activeSheet.metric}
                                </span>
                              </div>

                              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                {activeSheet.lines.map((line, i) => (
                                  <div
                                    key={i}
                                    className="rounded-lg border border-[var(--border-line)] bg-[var(--bg-card)]/70 px-3 py-2 font-mono text-[11px] text-[var(--text-secondary)]"
                                  >
                                    <span className="mr-1.5 font-bold text-[var(--text-primary)]">
                                      0{i + 1}.
                                    </span>
                                    {line}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })()}
                    </AnimatePresence>
                  </div>

                  {/* Right Navigation Button */}
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next project slide"
                    data-cursor="interactive"
                    className="absolute top-1/2 -right-2 z-30 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)]/90 text-[var(--text-primary)] shadow-xl backdrop-blur-md transition-all hover:scale-105 hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)] sm:-right-6 sm:h-12 sm:w-12"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>

                {/* Bottom Thumbnail Strip + Prev/Next Bar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-line)] pt-4">
                  {/* Slide Selector Pills (representing each extracted sheet from the folder) */}
                  <div className="flex flex-wrap items-center gap-2">
                    {galleryPopup.project.sheets.map((sheet, idx) => {
                      const isActive = idx === galleryPopup.slideIndex;
                      return (
                        <button
                          key={sheet.title}
                          type="button"
                          onClick={() =>
                            setGalleryPopup((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    direction:
                                      idx > prev.slideIndex ? 1 : -1,
                                    slideIndex: idx,
                                  }
                                : null
                            )
                          }
                          className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-all ${
                            isActive
                              ? "border-[var(--chip-filled-bg)] bg-[var(--chip-filled-bg)] font-bold text-[var(--chip-filled-text)]"
                              : "border-[var(--border-line)] bg-[var(--bg-primary)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                          }`}
                        >
                          <span>0{idx + 1}</span>
                          <span className="hidden sm:inline">
                            {sheet.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Quick Actions */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-line)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-[var(--border-line)] px-3 py-1.5 font-mono text-xs text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeCaseStudy && (
          <motion.div
            data-lenis-prevent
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
              data-lenis-prevent
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 text-[var(--text-primary)] shadow-2xl sm:p-8"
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
