"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Building2 } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroCanvasWrapper } from "@/components/three/CanvasWrapper";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Section 1 — Hero:
 * - Left: "Hi, I'm [Name]." + role "AI Engineer & Full-Stack Developer." +
 *   "Currently at [Company] / [Role], [City, Country]"
 * - Center: Grayscale portrait card layered with the interactive 3D R3F sculpture
 * - Right: Tagline ("I build RAG pipelines and automate repetitive workflows, saving hours of manual work.")
 *   + white button "Explore projects ↗"
 * - GSAP ScrollTrigger drives the 3D object rotation/scale and portrait parallax.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitCardRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion, isLowEndOrMobile } = useDeviceCapabilities();

  const [scrollProgress, setScrollProgress] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });

      if (portraitCardRef.current && !isLowEndOrMobile) {
        gsap.to(portraitCardRef.current, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion, isLowEndOrMobile]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePosition({ x: normX, y: normY });
  };

  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Introduction and Hero"
      className="relative min-h-screen w-full border-b border-[var(--border-line)] pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-line)] pb-4 font-mono text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
          <span>PORTFOLIO // EDITION 2026</span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
            {profile.availability}
          </span>
        </div>

        {/* Main 3-Column Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Greeting, Huge Role Heading, Currently At */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between space-y-6 lg:col-span-4"
          >
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                01 // IDENTITY
              </p>
              <h1 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[var(--text-primary)] sm:text-4xl">
                {profile.hero.greetingPrefix} {profile.name}.
              </h1>
              <p className="mt-4 text-4xl leading-[1.03] font-extrabold tracking-[-0.045em] text-[var(--text-primary)] sm:text-5xl xl:text-6xl">
                {profile.hero.roleHeading}
              </p>
            </div>

            {/* Currently at [Company] / [Role], [City, Country] */}
            <div className="rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/65 p-4 backdrop-blur-sm">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                {profile.hero.currentlyAtLabel}
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                <span>
                  {profile.company} / {profile.currentRole}
                </span>
              </p>
              <p className="mt-1 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{profile.location}</span>
              </p>
            </div>

            {/* Metric Strip */}
            <div className="grid grid-cols-3 gap-3 border-t border-[var(--border-line)] pt-5">
              {profile.hero.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-lg font-bold tracking-tight text-[var(--text-primary)] sm:text-xl">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CENTER COLUMN: Grayscale Portrait Card + Interactive 3D Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-4"
          >
            <div
              ref={portraitCardRef}
              className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_25px_70px_rgba(0,0,0,0.45)]"
            >
              {/* Grayscale Portrait via next/image */}
              <Image
                src="/images/portrait.svg"
                alt={profile.hero.portraitAlt}
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 45vw, 380px"
                className="grayscale-media object-cover opacity-80 transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Interactive 3D Object Layered Over/Next to Portrait */}
              <div className="absolute inset-0 z-10">
                <HeroCanvasWrapper
                  scrollProgress={scrollProgress}
                  mousePosition={mousePosition}
                />
              </div>

              {/* Subtle Bottom Caption Bar */}
              <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-20 border-t border-white/15 bg-black/65 px-4 py-2.5 backdrop-blur-md">
                <p className="truncate font-mono text-[10px] tracking-[0.18em] text-[#d4d4d4]">
                  {profile.hero.portraitCaption}
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Tagline + White Button "Explore projects ↗" */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between space-y-8 lg:col-span-4 lg:pl-4"
          >
            <div className="space-y-5">
              <p className="font-mono text-xs tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                02 // VALUE PROPOSITION
              </p>
              <p className="text-xl leading-relaxed font-medium tracking-tight text-[var(--text-primary)] sm:text-2xl">
                &ldquo;{profile.tagline}&rdquo;
              </p>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {profile.bio}
              </p>
            </div>

            <div className="pt-2">
              <MagneticButton
                href={profile.hero.ctaHref}
                onClick={() => {
                  const el = document.querySelector(profile.hero.ctaHref);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="border border-[var(--chip-filled-bg)] bg-[var(--chip-filled-bg)] px-7 py-3.5 text-sm font-semibold text-[var(--chip-filled-text)] shadow-lg transition-all hover:bg-transparent hover:text-[var(--text-primary)]"
              >
                <span>{profile.hero.ctaLabel}</span>
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
