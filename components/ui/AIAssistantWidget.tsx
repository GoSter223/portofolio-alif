"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, Sparkles, X, CornerDownLeft, RotateCcw } from "lucide-react";
import { profile } from "@/data/profile";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

/**
 * Floating bottom-right AI assistant widget:
 * - Chat panel "[Name]'s AI Assistant"
 * - "Thinking…" state
 * - Input "Ask about [Name]…"
 * - Disclaimer
 * - Streams responses from `/api/chat`
 */
export function AIAssistantWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content: profile.aiAssistant.welcomeMessage,
    },
  ]);

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [messages, isThinking, isOpen]);

  const sendMessage = async (questionText?: string) => {
    const prompt = (questionText ?? input).trim();
    if (!prompt || isThinking) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: prompt,
    };

    const assistantMsgId = `assistant-${Date.now() + 1}`;

    setMessages((prev) => [...prev, userMsg]);
    if (!questionText) setInput("");
    setIsThinking(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (!response.ok || !response.body) {
        throw new Error("Failed to connect to assistant stream");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";
      let firstChunkReceived = false;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;

        if (!firstChunkReceived && accumulated.trim().length > 0) {
          firstChunkReceived = true;
          setIsThinking(false);
          setMessages((prev) => [
            ...prev,
            { id: assistantMsgId, role: "assistant", content: accumulated },
          ]);
        } else if (firstChunkReceived) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantMsgId ? { ...m, content: accumulated } : m
            )
          );
        }
      }

      setIsThinking(false);
    } catch {
      setIsThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantMsgId,
          role: "assistant",
          content: `I couldn't reach the live endpoint right now, but you can reach ${profile.name} directly at ${profile.email}.`,
        },
      ]);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content: profile.aiAssistant.welcomeMessage,
      },
    ]);
  };

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            aria-label={profile.aiAssistant.assistantTitle}
            className="mb-3 flex h-[470px] w-[calc(100vw-2.5rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] shadow-[0_24px_60px_rgba(0,0,0,0.55)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-line)] bg-[var(--bg-elevated)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)]">
                  <Bot className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-tight text-[var(--text-primary)]">
                    {profile.aiAssistant.assistantTitle}
                  </h3>
                  <p className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--text-secondary)]">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--text-primary)]" />
                    RAG CONTEXT // ONLINE
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Assistant"
                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages Thread */}
            <div
              ref={scrollContainerRef}
              data-lenis-prevent
              className="flex-1 space-y-3 overflow-y-auto overscroll-contain px-4 py-3.5 text-xs leading-relaxed"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[86%] rounded-xl px-3.5 py-2.5 whitespace-pre-wrap ${
                      msg.role === "user"
                        ? "bg-[var(--chip-filled-bg)] text-[var(--chip-filled-text)] font-medium"
                        : "border border-[var(--border-line)] bg-[var(--bg-primary)] text-[var(--text-primary)]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Thinking State */}
              {isThinking && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-xl border border-[var(--border-line)] bg-[var(--bg-primary)] px-3.5 py-2.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    <span className="inline-block h-2 w-2 animate-ping rounded-full bg-[var(--text-primary)]" />
                    <span>{profile.aiAssistant.thinkingText}</span>
                  </div>
                </div>
              )}

              {/* Suggested Quick Prompts when only welcome message exists */}
              {messages.length === 1 && !isThinking && (
                <div className="pt-2">
                  <p className="mb-2 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase">
                    Suggested Queries
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.aiAssistant.suggestedPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => sendMessage(prompt)}
                        className="cursor-pointer rounded-lg border border-[var(--border-line)] bg-[var(--bg-primary)]/70 px-2.5 py-1.5 text-left text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Input Form + Disclaimer */}
            <div className="border-t border-[var(--border-line)] bg-[var(--bg-elevated)] p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage();
                }}
                className="flex items-center gap-2 rounded-xl border border-[var(--border-line)] bg-[var(--bg-primary)] px-3 py-1.5 focus-within:border-[var(--border-strong)]"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={profile.aiAssistant.inputPlaceholder}
                  aria-label={profile.aiAssistant.inputPlaceholder}
                  disabled={isThinking}
                  className="w-full bg-transparent text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isThinking}
                  aria-label="Send message"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[var(--chip-filled-bg)] text-[var(--chip-filled-text)] transition-opacity disabled:cursor-not-allowed disabled:opacity-35"
                >
                  {isThinking ? (
                    <CornerDownLeft className="h-3.5 w-3.5 animate-pulse" />
                  ) : (
                    <Send className="h-3.5 w-3.5" />
                  )}
                </button>
              </form>
              <p className="mt-2 text-center text-[10px] leading-tight text-[var(--text-secondary)]">
                {profile.aiAssistant.disclaimer}
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Trigger Pill Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        data-cursor="interactive"
        aria-expanded={isOpen}
        aria-label={profile.aiAssistant.assistantTitle}
        className="group flex cursor-pointer items-center gap-2.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-[var(--chip-filled-bg)] hover:text-[var(--chip-filled-text)]"
      >
        <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
        <span>{profile.aiAssistant.assistantTitle}</span>
      </button>
    </div>
  );
}
