import { NextRequest } from "next/server";
import { profile } from "@/data/profile";

export const runtime = "nodejs";

interface IncomingMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Builds the grounding system prompt from /data/profile.ts so the LLM
 * has complete knowledge of [Name]'s bio, tech stack, projects, experience, and contact info.
 */
function buildSystemPrompt(): string {
  const stackSummary = profile.techStack.categories
    .map(
      (cat) =>
        `- ${cat.title}: ${cat.items.map((item) => item.name).join(", ")}`
    )
    .join("\n");

  const projectsSummary = profile.projects.items
    .map(
      (proj) =>
        `- ${proj.title} (${proj.category}, ${proj.year}): ${proj.shortDescription} | Architecture: ${proj.architecture.join("; ")} | Outcomes: ${proj.outcomes.join("; ")} | Stack: ${proj.tags.join(", ")}`
    )
    .join("\n");

  const experienceSummary = profile.experience.items
    .map(
      (exp) =>
        `- ${exp.title} at ${exp.organization} (${exp.date}, ${exp.location}): ${exp.description} Highlights: ${exp.highlights.join("; ")}`
    )
    .join("\n");

  return `You are ${profile.aiAssistant.assistantTitle}, an AI portfolio assistant embedded on ${profile.name}'s monochrome portfolio website.
Answer questions concisely, accurately, and professionally using ONLY the grounded profile data below.

PROFILE DATA:
- Name: ${profile.name}
- Role: ${profile.role}
- Currently at: ${profile.company} / ${profile.currentRole} (${profile.location})
- Tagline: ${profile.tagline}
- Bio: ${profile.bio}
- Availability: ${profile.availability}
- Contact Email: ${profile.email}

TECH STACK:
${stackSummary}

FEATURED PROJECTS:
${projectsSummary}

EXPERIENCE:
${experienceSummary}

SOCIALS:
${profile.socials.map((s) => `- ${s.platform}: ${s.url}`).join("\n")}

GUIDELINES:
1. Keep responses crisp, structured, and under 130 words unless detail is requested.
2. Highlight measurable outcomes (e.g., 84% manual work reduction, -57% MTTR, 4.6x screening velocity, 99.8% citation faithfulness).
3. If asked how to hire or contact ${profile.name}, share ${profile.email} or suggest the "Let's talk." section.`;
}

/**
 * Profile-grounded synthesis fallback when ANTHROPIC_API_KEY / OPENAI_API_KEY
 * is not provided in the environment, ensuring the streaming assistant works
 * reliably in local previews and zero-config deployments.
 */
function synthesizeGroundedAnswer(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("project") || q.includes("rag") || q.includes("built") || q.includes("portfolio")) {
    return `${profile.name} has engineered four flagship production systems:\n\n1. Workflow Automation — Multi-agent LangGraph pipeline reducing manual document ops by 84% (~320 hrs/mo saved).\n2. SmartOps — AIOps hybrid vector-search copilot (Qdrant + BM25) cutting incident MTTR by 57%.\n3. ResumeLens — Explainable rubric evaluation suite accelerating technical screening by 4.6x.\n4. CRIS — Clinical & Regulatory RAG platform with 99.8% NLI-verified citation faithfulness across 120k+ protocol pages.`;
  }

  if (q.includes("workflow") || q.includes("automate") || q.includes("manual")) {
    const wf = profile.projects.items[0];
    return `${wf.title} is an event-driven multi-agent orchestration engine built with ${wf.tags.join(", ")}. It uses cyclic LangGraph state machines, layout-aware OCR, and idempotent Redis/BullMQ queues to cut manual processing time by 84% (~320 hours saved monthly) with 99.4% schema extraction precision.`;
  }

  if (q.includes("smartops") || q.includes("aiops")) {
    const so = profile.projects.items[1];
    return `${so.title} correlates logs, Kubernetes events, and postmortems using Reciprocal Rank Fusion (dense Qdrant vectors + sparse BM25) and cross-encoder reranking. It reduced tier-1 microservice MTTR by 57% and deflected 68% of recurring L1 on-call escalations.`;
  }

  if (q.includes("resumelens") || q.includes("resume")) {
    const rl = profile.projects.items[2];
    return `${rl.title} parses technical resumes against structured engineering rubrics with 100% source-cited evidence spans, accelerating hiring screening by 4.6x across 35,000+ processed profiles.`;
  }

  if (q.includes("cris") || q.includes("clinical") || q.includes("regulatory")) {
    const cris = profile.projects.items[3];
    return `${cris.title} (${cris.category}) indexes 120k+ regulatory protocol pages with parent-child chunking and a Natural Language Inference (NLI) entailment gate—achieving 99.8% citation faithfulness and shrinking audit cycles from 3 weeks to 4 hours.`;
  }

  if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("tool")) {
    return `${profile.name}'s core stack spans three pillars:\n• AI & ML: RAG Architectures, LangChain/LangGraph, LlamaIndex, Claude & OpenAI APIs, vLLM, Hybrid Reranking, PyTorch.\n• Languages & Frameworks: TypeScript, Python, Next.js 15, React 19, FastAPI, Three.js / R3F, GSAP.\n• Cloud & Data: PostgreSQL + pgvector, Qdrant/Pinecone, Redis, Docker/Kubernetes, AWS, Langfuse.`;
  }

  if (
    q.includes("hire") ||
    q.includes("contact") ||
    q.includes("email") ||
    q.includes("freelance") ||
    q.includes("available") ||
    q.includes("role")
  ) {
    return `${profile.name} is currently ${profile.currentRole} at ${profile.company} (${profile.location}) and runs independent consulting (${profile.availability}).\n\nYou can reach out directly at ${profile.email} or use the "Let's talk." form at the bottom of the page.`;
  }

  return `${profile.name} is an ${profile.role} currently at ${profile.company} (${profile.currentRole}) in ${profile.location}. ${profile.tagline}\n\nAsk me about his featured RAG systems (Workflow Automation, SmartOps, ResumeLens, CRIS), his tech stack, or how to collaborate!`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { messages?: IncomingMessage[] };
    const messages = body.messages ?? [];
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ?? "";

    const anthropicKey = process.env.ANTHROPIC_API_KEY?.trim();
    const openaiKey = process.env.OPENAI_API_KEY?.trim();
    const systemPrompt = buildSystemPrompt();

    // 1. Live Anthropic Messages Streaming API if ANTHROPIC_API_KEY is configured
    if (anthropicKey) {
      const anthropicModel =
        process.env.ANTHROPIC_MODEL?.trim() || "claude-3-5-sonnet-latest";

      const upstream = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": anthropicKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: anthropicModel,
          max_tokens: 450,
          system: systemPrompt,
          stream: true,
          messages: messages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      if (upstream.ok && upstream.body) {
        const encoder = new TextEncoder();
        const decoder = new TextDecoder();

        const stream = new ReadableStream({
          async start(controller) {
            const reader = upstream.body!.getReader();
            let buffer = "";

            try {
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? "";

                for (const line of lines) {
                  if (!line.startsWith("data: ")) continue;
                  const dataStr = line.slice(6).trim();
                  if (!dataStr || dataStr === "[DONE]") continue;
                  try {
                    const parsed = JSON.parse(dataStr);
                    if (
                      parsed.type === "content_block_delta" &&
                      parsed.delta?.text
                    ) {
                      controller.enqueue(encoder.encode(parsed.delta.text));
                    }
                  } catch {
                    // ignore partial JSON frame
                  }
                }
              }
            } finally {
              controller.close();
            }
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
          },
        });
      }
    }

    // 2. Optional OpenAI Streaming API if OPENAI_API_KEY is configured
    if (openaiKey) {
      const openaiModel = process.env.OPENAI_MODEL?.trim() || "gpt-4o-mini";
      const upstream = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: openaiModel,
          stream: true,
          max_tokens: 450,
          messages: [
            { role: "system", content: systemPrompt },
            ...messages.map((m) => ({ role: m.role, content: m.content })),
          ],
        }),
      });

      if (upstream.ok && upstream.body) {
        const encoder = new TextEncoder();
        const decoder = new TextDecoder();

        const stream = new ReadableStream({
          async start(controller) {
            const reader = upstream.body!.getReader();
            let buffer = "";
            try {
              while (true) {
                const { done, value } = await reader.read();
                if (done) break;
                buffer += decoder.decode(value, { stream: true });
                const lines = buffer.split("\n");
                buffer = lines.pop() ?? "";

                for (const line of lines) {
                  if (!line.startsWith("data: ")) continue;
                  const dataStr = line.slice(6).trim();
                  if (!dataStr || dataStr === "[DONE]") continue;
                  try {
                    const parsed = JSON.parse(dataStr);
                    const delta = parsed.choices?.[0]?.delta?.content;
                    if (delta) {
                      controller.enqueue(encoder.encode(delta));
                    }
                  } catch {
                    // ignore frame parse errors
                  }
                }
              }
            } finally {
              controller.close();
            }
          },
        });

        return new Response(stream, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "no-cache, no-transform",
          },
        });
      }
    }

    // 3. Local grounded token streaming fallback (zero-config mode)
    const fallbackText = synthesizeGroundedAnswer(lastUserMessage);
    const words = fallbackText.split(" ");
    const encoder = new TextEncoder();

    const stream = new ReadableStream({
      async start(controller) {
        for (let i = 0; i < words.length; i++) {
          const token = (i === 0 ? "" : " ") + words[i];
          controller.enqueue(encoder.encode(token));
          await new Promise((r) => setTimeout(r, 18));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    });
  } catch {
    return new Response(
      `Unable to process query right now. Please contact ${profile.name} at ${profile.email}.`,
      { status: 200, headers: { "Content-Type": "text/plain; charset=utf-8" } }
    );
  }
}
