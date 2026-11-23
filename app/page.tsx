import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FooterSection } from "@/components/sections/FooterSection";

/**
 * Main Portfolio Landing Page
 * Renders the six required monochrome sections in order:
 * 1. Hero
 * 2. Tech Stack
 * 3. Featured Projects
 * 4. Experience
 * 5. Let's talk
 * 6. Footer
 */
export default function HomePage() {
  return (
    <main className="relative flex min-h-screen flex-col">
      <HeroSection />
      <TechStackSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
