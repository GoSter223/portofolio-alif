"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";

const EXPLORE_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Freelance", href: "#freelance" },
  { label: "Contact", href: "#contact" },
];

/**
 * Monochrome line-art crowd illustration at the base of the footer:
 * A continuous fine-line architectural illustration of diverse figures/visitors
 * gathered at the bottom of the portfolio.
 */
function LineArtCrowdIllustration() {
  // Generate 28 distinct line-art visitors across a 1440px wide SVG canvas
  const figures = Array.from({ length: 28 }, (_, i) => {
    const x = 35 + i * 50 + ((i % 3) - 1) * 8;
    const heightOffset = (i * 17) % 22;
    const headY = 54 + heightOffset;
    const shoulderY = headY + 14;
    const torsoBottom = 138;
    const lookingRight = i % 2 === 0;

    return { x, headY, shoulderY, torsoBottom, lookingRight, id: i };
  });

  return (
    <div className="relative w-full overflow-hidden pt-2 select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 140"
        className="h-24 w-full text-[#f5f5f5] opacity-35 sm:h-32"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Horizon ground line */}
        <line
          x1="0"
          y1="138"
          x2="1440"
          y2="138"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.4"
        />

        {figures.map((f) => (
          <g
            key={f.id}
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Head contour */}
            <circle cx={f.x} cy={f.headY} r="7.5" fill="#050308" />
            {/* Minimal facial profile / glasses detail */}
            {f.id % 3 === 0 && (
              <line
                x1={f.x - 4}
                y1={f.headY - 1}
                x2={f.x + 5}
                y2={f.headY - 1}
                strokeWidth="1"
              />
            )}
            {/* Coat / Shoulders contour */}
            <path
              d={`M ${f.x - 16} ${f.torsoBottom} L ${f.x - 14} ${f.shoulderY + 6} Q ${f.x} ${f.shoulderY - 2} ${f.x + 14} ${f.shoulderY + 6} L ${f.x + 16} ${f.torsoBottom}`}
              fill="#050308"
            />
            {/* Lapel / Collar detail lines */}
            <path
              d={`M ${f.x - 5} ${f.shoulderY + 2} L ${f.x} ${f.shoulderY + 18} L ${f.x + 5} ${f.shoulderY + 2}`}
              strokeOpacity="0.7"
            />
            {/* Raised arm / laptop / phone silhouette on select figures */}
            {f.id % 5 === 0 && (
              <path
                d={`M ${f.x + 12} ${f.shoulderY + 18} L ${f.x + 20} ${f.shoulderY + 4} L ${f.x + 25} ${f.shoulderY + 6}`}
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}

/**
 * Section 6 — Footer:
 * - Near-black (#050308)
 * - 3 columns:
 *   1. Logo + role
 *   2. Explore links
 *   3. Get in touch + email + ©2026
 * - Huge faint name watermark
 * - Line-art crowd illustration
 * - Small text: "Finally, some traffic coming to this site."
 */
export function FooterSection() {
  return (
    <footer
      aria-label="Site Footer"
      className="relative w-full overflow-hidden border-t border-white/15 bg-[#050308] pt-20 text-[#f5f5f5]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* 3 Columns */}
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-16 md:grid-cols-3">
          {/* Column 1: Logo + Role */}
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/5 font-mono text-sm font-bold tracking-tighter text-[#f5f5f5]">
                {profile.initials}.
              </span>
              <span className="text-lg font-bold tracking-tight text-[#f5f5f5]">
                {profile.name}
              </span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#9a9a9a]">
              {profile.role}
            </p>
            <p className="font-mono text-xs text-[#737373]">
              {profile.company} • {profile.location}
            </p>
          </div>

          {/* Column 2: Explore Links */}
          <div>
            <h3 className="font-mono text-xs tracking-[0.22em] text-[#9a9a9a] uppercase">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-cursor="interactive"
                    className="inline-flex items-center gap-1 text-[#d4d4d4] transition-colors hover:text-white"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-50" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Get in touch + email + ©2026 */}
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <h3 className="font-mono text-xs tracking-[0.22em] text-[#9a9a9a] uppercase">
                Get in touch
              </h3>
              <a
                href={`mailto:${profile.email}`}
                data-cursor="interactive"
                className="mt-3 inline-block text-base font-semibold tracking-tight text-[#f5f5f5] underline-offset-4 hover:underline sm:text-lg"
              >
                {profile.email}
              </a>
              <p className="mt-2 text-xs text-[#9a9a9a]">
                {profile.availability}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4 font-mono text-xs text-[#9a9a9a]">
              <span>{profile.footer.copyright}</span>
              <span>ALL RIGHTS RESERVED</span>
            </div>
          </div>
        </div>

        {/* Huge Faint 3D-Beveled Name Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative mt-10 flex items-center justify-center overflow-hidden select-none"
        >
          <span
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.08), 0 12px 35px rgba(0,0,0,0.9)",
            }}
            className="text-center text-[13vw] leading-[0.86] font-black tracking-[-0.06em] whitespace-nowrap text-white/[0.05] uppercase"
          >
            {profile.name}
          </span>
        </div>

        {/* Small witty note above the crowd illustration */}
        <p className="mt-4 text-center font-mono text-xs tracking-wide text-[#9a9a9a]">
          {profile.footer.trafficNote}
        </p>
      </div>

      {/* Line-Art Crowd Illustration at the bottom edge */}
      <LineArtCrowdIllustration />
    </footer>
  );
}
