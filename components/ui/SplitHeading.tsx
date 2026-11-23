"use client";

import React from "react";
import { motion } from "framer-motion";
import { useDeviceCapabilities } from "@/hooks/useDeviceCapabilities";
import { cn } from "@/lib/utils";

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

/**
 * Huge bold heading with tight tracking and character/word staggered reveal on scroll.
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
}: SplitHeadingProps) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const words = text.split(" ");

  if (prefersReducedMotion) {
    return (
      <Tag
        className={cn(
          "text-4xl font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl",
          className
        )}
      >
        {text}
      </Tag>
    );
  }

  return (
    <Tag
      aria-label={text}
      className={cn(
        "flex flex-wrap text-4xl font-bold tracking-[-0.04em] text-[var(--text-primary)] sm:text-6xl lg:text-7xl",
        className
      )}
    >
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          className="mr-[0.26em] inline-flex overflow-hidden pb-1"
        >
          <motion.span
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.65,
              delay: delay + wordIndex * 0.06,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
