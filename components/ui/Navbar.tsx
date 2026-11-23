"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MoreHorizontal, Moon, Sun, X, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { useTheme } from "@/hooks/useTheme";

const NAV_LINKS = [
  { label: "About", href: "#about", index: "01" },
  { label: "Skills", href: "#skills", index: "02" },
  { label: "Projects", href: "#projects", index: "03" },
  { label: "Experience", href: "#experience", index: "04" },
  { label: "Freelance", href: "#freelance", index: "05" },
  { label: "Contact", href: "#contact", index: "06" },
];

/**
 * Floating pill navbar (fixed, top-center, blurred dark glass):
 * Name on the left, theme toggle + "..." button on the right that opens a menu
 * (About, Skills, Projects, Experience, Freelance, Contact).
 */
export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="pointer-events-none fixed top-5 right-0 left-0 z-50 flex justify-center px-4">
      <div ref={navRef} className="pointer-events-auto relative">
        {/* Main Floating Glass Pill */}
        <nav
          aria-label="Primary navigation"
          className="flex items-center justify-between gap-8 rounded-full border border-[var(--border-line)] bg-[var(--bg-glass)] px-5 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition-colors duration-300 sm:min-w-[360px]"
        >
          {/* Left: Name */}
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#about");
            }}
            data-cursor="interactive"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-80"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-[var(--text-primary)]" />
            <span>{profile.name}</span>
          </a>

          {/* Right: Theme Toggle + "..." Menu Trigger */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              data-cursor="interactive"
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-transparent text-[var(--text-secondary)] transition-all hover:border-[var(--border-line)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              data-cursor="interactive"
              aria-expanded={menuOpen}
              aria-controls="floating-nav-menu"
              aria-label="Toggle navigation menu"
              className="flex h-8 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-line)] bg-[var(--bg-card)]/60 text-[var(--text-primary)] transition-all hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
            >
              {menuOpen ? (
                <X className="h-3.5 w-3.5" />
              ) : (
                <MoreHorizontal className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Dropdown Menu Card */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="floating-nav-menu"
              initial={{ opacity: 0, y: -10, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="absolute top-full right-0 left-0 mt-2.5 overflow-hidden rounded-2xl border border-[var(--border-line)] bg-[var(--bg-glass)] p-2 shadow-2xl backdrop-blur-2xl"
            >
              <ul className="divide-y divide-[var(--border-line)]/50">
                {NAV_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href);
                      }}
                      data-cursor="interactive"
                      className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[10px] text-[var(--text-secondary)] transition-colors group-hover:text-[var(--bg-primary)]/70">
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
