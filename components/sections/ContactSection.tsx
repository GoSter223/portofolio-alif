"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ArrowUpRight, Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { buildMailtoUrl } from "@/lib/utils";

/**
 * Section 5 — Let's talk:
 * - Left: copy + email with a copy-to-clipboard button + socials (LinkedIn, GitHub, Instagram, Upwork)
 * - Right: underline-style form (name, email, message) + "Create email draft ↗" that opens a prefilled mailto:
 */
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [draftGenerated, setDraftGenerated] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback copy method
      const input = document.createElement("input");
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = buildMailtoUrl({
      to: profile.email,
      name,
      email,
      message,
    });
    setDraftGenerated(true);
    window.location.href = mailtoUrl;
    setTimeout(() => setDraftGenerated(false), 4000);
  };

  return (
    <section
      id="contact"
      aria-label="Contact and Let's Talk"
      className="relative w-full py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN: Copy + Email Copy-to-Clipboard + Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between space-y-10 lg:col-span-6"
          >
            <div>
              <p className="mb-3 font-mono text-xs tracking-[0.22em] text-[var(--text-secondary)] uppercase">
                05 // INITIATE TRANSMISSION
              </p>
              <SplitHeading text={profile.contact.heading} />
              <p className="mt-4 font-mono text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase">
                {profile.contact.subcopy}
              </p>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {profile.contact.description}
              </p>
            </div>

            {/* Email with Copy-to-Clipboard Button */}
            <div className="rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/55 p-5">
              <p className="font-mono text-[10px] tracking-[0.22em] text-[var(--text-secondary)] uppercase">
                DIRECT ELECTRONIC MAIL
              </p>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  data-cursor="interactive"
                  className="flex items-center gap-2.5 text-base font-semibold tracking-tight text-[var(--text-primary)] underline-offset-4 hover:underline sm:text-lg"
                >
                  <Mail className="h-4 w-4 text-[var(--text-secondary)]" />
                  <span>{profile.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  data-cursor="interactive"
                  aria-label="Copy email address to clipboard"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-3 font-mono text-[11px] text-[var(--text-secondary)]">
                {profile.contact.responseTime}
              </p>
            </div>

            {/* Socials: LinkedIn, GitHub, Instagram, Upwork */}
            <div>
              <p className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                NETWORKS & PROFILES
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {profile.socials.map((social) => (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="interactive"
                    className="group flex flex-col justify-between rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/40 p-3.5 transition-all duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold">
                        {social.platform}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </div>
                    <span className="mt-2 truncate font-mono text-[10px] text-[var(--text-secondary)] transition-colors group-hover:text-[var(--chip-filled-text)]/75">
                      {social.handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Underline-Style Form + "Create email draft ↗" */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-xl border border-[var(--border-line)] bg-[var(--bg-card)]/40 p-6 sm:p-10"
            >
              <p className="mb-8 font-mono text-xs tracking-[0.2em] text-[var(--text-secondary)] uppercase">
                DIRECT BRIEF // UNDERLINE FORM
              </p>

              <div className="space-y-8">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase"
                  >
                    01 / Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-2 w-full border-0 border-b border-[var(--border-strong)] bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--text-primary)] focus:outline-none"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase"
                  >
                    02 / Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@company.com"
                    className="mt-2 w-full border-0 border-b border-[var(--border-strong)] bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--text-primary)] focus:outline-none"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-[11px] tracking-[0.18em] text-[var(--text-secondary)] uppercase"
                  >
                    03 / Project Brief or Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the workflow you want to automate or the RAG system you're building…"
                    className="mt-2 w-full resize-none border-0 border-b border-[var(--border-strong)] bg-transparent pb-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/50 focus:border-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  className="border border-[var(--chip-filled-bg)] bg-[var(--chip-filled-bg)] px-7 py-3.5 text-sm font-semibold text-[var(--chip-filled-text)] transition-all hover:bg-transparent hover:text-[var(--text-primary)]"
                >
                  <span>Create email draft ↗</span>
                </MagneticButton>

                {draftGenerated && (
                  <span
                    role="status"
                    className="font-mono text-xs text-[var(--text-secondary)]"
                  >
                    Opening prefilled mailto: draft…
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
