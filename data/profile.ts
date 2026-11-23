export interface TechChip {
  name: string;
  featured?: boolean; // true = filled white (dark mode) / filled black (light mode), false = outlined
  category?: string;
}

export interface TechCategory {
  id: string;
  title: string;
  subtitle: string;
  items: TechChip[];
}

export interface ProjectSheet {
  title: string;
  subtitle: string;
  metric: string;
  lines: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  year: string;
  shortDescription: string;
  caseStudySummary: string;
  architecture: string[];
  outcomes: string[];
  tags: string[];
  projectUrl: string;
  caseStudyUrl: string;
  githubUrl: string;
  sheets: [ProjectSheet, ProjectSheet, ProjectSheet];
}

export interface ExperienceItem {
  id: string;
  date: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
  badges: Array<"Current role" | "Ongoing" | "Contract" | "Full-time" | "Freelance">;
  isFreelance?: boolean;
}

export interface SocialLink {
  platform: "LinkedIn" | "GitHub" | "Instagram" | "Upwork";
  label: string;
  handle: string;
  url: string;
}

export interface ProfileData {
  /** Personal placeholder data — edit these values to customize your portfolio */
  name: string;
  firstName: string;
  lastName: string;
  initials: string;
  handle: string;
  role: string;
  company: string;
  currentRole: string;
  location: string;
  email: string;
  siteUrl: string;
  availability: string;
  tagline: string;
  bio: string;
  preloader: {
    codeTitle: string;
    trackLabel: string;
    copyright: string;
  };
  hero: {
    greetingPrefix: string;
    roleHeading: string;
    currentlyAtLabel: string;
    ctaLabel: string;
    ctaHref: string;
    portraitAlt: string;
    portraitCaption: string;
    stats: Array<{ label: string; value: string }>;
  };
  techStack: {
    heading: string;
    description: string;
    categories: [TechCategory, TechCategory, TechCategory];
  };
  projects: {
    heading: string;
    description: string;
    githubUrl: string;
    githubLabel: string;
    items: [ProjectItem, ProjectItem, ProjectItem, ProjectItem];
  };
  experience: {
    heading: string;
    description: string;
    items: ExperienceItem[];
  };
  contact: {
    heading: string;
    subcopy: string;
    description: string;
    responseTime: string;
  };
  footer: {
    copyright: string;
    trafficNote: string;
  };
  socials: SocialLink[];
  aiAssistant: {
    assistantTitle: string;
    inputPlaceholder: string;
    thinkingText: string;
    disclaimer: string;
    welcomeMessage: string;
    suggestedPrompts: string[];
  };
}

export const profile: ProfileData = {
  // ============================================================================
  // PERSONAL PLACEHOLDERS — Replace [Name], [Company], [Role], email & socials
  // ============================================================================
  name: "Alex Mercer",
  firstName: "Alex",
  lastName: "Mercer",
  initials: "AM",
  handle: "@alexmercer",
  role: "AI Engineer & Full-Stack Developer.",
  company: "AetherLabs AI",
  currentRole: "Senior AI Systems Engineer",
  location: "San Francisco, CA",
  email: "alex.mercer@example.com",
  siteUrl: "https://alexmercer.dev",
  availability: "Available for select AI & Full-Stack engagements",
  tagline:
    "I build RAG pipelines and automate repetitive workflows, saving hours of manual work.",
  bio: "AI Engineer and Full-Stack Developer specializing in deterministic retrieval-augmented generation (RAG), autonomous multi-agent workflows, high-throughput TypeScript/Python backends, and tactile monochrome interfaces.",

  preloader: {
    codeTitle: "< SOFTWARE ENGINEER />",
    trackLabel: "{{ /AI & FULL-STACK DEVELOPMENT }}",
    copyright: "©2026",
  },

  hero: {
    greetingPrefix: "Hi, I'm",
    roleHeading: "AI Engineer & Full-Stack Developer.",
    currentlyAtLabel: "Currently at",
    ctaLabel: "Explore projects ↗",
    ctaHref: "#projects",
    portraitAlt: "Monochrome portrait of Alex Mercer",
    portraitCaption: "SYS.ID // 0049-AI — NEURAL ARCHITECTURE & FULL-STACK SYSTEMS",
    stats: [
      { label: "RAG Latency P95", value: "<340ms" },
      { label: "Hours Automated", value: "14,000+" },
      { label: "Production Pipelines", value: "28+" },
    ],
  },

  techStack: {
    heading: "Tech Stack.",
    description:
      "Production-tested models, orchestration frameworks, and cloud infrastructure engineered for low-latency AI systems.",
    categories: [
      {
        id: "ai-ml",
        title: "AI & Machine Learning",
        subtitle: "01 // INTELLIGENCE & RETRIEVAL",
        items: [
          { name: "RAG Architectures", featured: true },
          { name: "LangChain / LangGraph", featured: true },
          { name: "LlamaIndex", featured: false },
          { name: "Claude & OpenAI APIs", featured: true },
          { name: "PyTorch", featured: false },
          { name: "Hugging Face", featured: false },
          { name: "vLLM / Ollama", featured: true },
          { name: "Semantic Search", featured: false },
          { name: "Hybrid Reranking", featured: true },
          { name: "Multi-Agent Systems", featured: false },
          { name: "Guardrails & Evals", featured: false },
          { name: "Fine-Tuning (LoRA)", featured: false },
        ],
      },
      {
        id: "languages-frameworks",
        title: "Languages & Frameworks",
        subtitle: "02 // APPLICATION & RUNTIME",
        items: [
          { name: "TypeScript", featured: true },
          { name: "Python", featured: true },
          { name: "Next.js 15", featured: true },
          { name: "React 19", featured: false },
          { name: "FastAPI", featured: true },
          { name: "Node.js", featured: false },
          { name: "Three.js / R3F", featured: true },
          { name: "Tailwind CSS", featured: false },
          { name: "GSAP & Framer Motion", featured: false },
          { name: "GraphQL / tRPC", featured: false },
          { name: "Rust (Bindings)", featured: false },
          { name: "SQL", featured: true },
        ],
      },
      {
        id: "tools-cloud",
        title: "Tools, Databases & Cloud",
        subtitle: "03 // INFRASTRUCTURE & STORAGE",
        items: [
          { name: "PostgreSQL + pgvector", featured: true },
          { name: "Pinecone / Qdrant", featured: true },
          { name: "Redis / Upstash", featured: false },
          { name: "Docker & Kubernetes", featured: true },
          { name: "AWS (Bedrock, ECS, S3)", featured: true },
          { name: "Vercel Edge", featured: false },
          { name: "Supabase", featured: false },
          { name: "Kafka / BullMQ", featured: false },
          { name: "GitHub Actions CI/CD", featured: true },
          { name: "OpenTelemetry", featured: false },
          { name: "Langfuse Tracing", featured: true },
          { name: "Terraform", featured: false },
        ],
      },
    ],
  },

  projects: {
    heading: "Featured Projects.",
    description:
      "Selected systems combining retrieval-augmented intelligence, automated operations, and resilient full-stack engineering.",
    githubUrl: "https://github.com/alexmercer",
    githubLabel: "GitHub ↗",
    items: [
      {
        id: "workflow-automation",
        index: "01",
        title: "Workflow Automation",
        category: "Autonomous Agentic Pipeline",
        year: "2026",
        shortDescription:
          "Event-driven multi-agent orchestration engine that ingests unstructured documents, routes approvals, and executes ERP/CRM actions with human-in-the-loop checkpoints.",
        caseStudySummary:
          "Designed to replace fragile spreadsheet macros and manual triage across 12 enterprise departments. Combines deterministic state machines (LangGraph) with structured LLM tool-calling and strict schema validation.",
        architecture: [
          "LangGraph cyclic DAG orchestrator with checkpoint persistence in PostgreSQL",
          "Hybrid OCR + layout-aware document parser handling PDFs, invoices, and webhooks",
          "Idempotent worker queues in BullMQ + Redis with automatic dead-letter replay",
        ],
        outcomes: [
          "Reduced manual document processing time by 84% (~320 hrs/month saved)",
          "99.4% schema extraction accuracy verified via automated shadow evals",
          "Sub-2s webhook-to-action dispatch across 50k+ monthly runs",
        ],
        tags: ["LangGraph", "FastAPI", "Next.js", "PostgreSQL", "Redis", "Docker"],
        projectUrl: "https://github.com/alexmercer/workflow-automation",
        caseStudyUrl: "#case-study-workflow-automation",
        githubUrl: "https://github.com/alexmercer/workflow-automation",
        sheets: [
          {
            title: "DAG_ORCHESTRATOR.TS",
            subtitle: "Spec 01 // Multi-Agent State Graph",
            metric: "-84% Manual Ops",
            lines: [
              "node.ingest -> node.classify -> node.extract",
              "confidence >= 0.94 ? dispatch() : escalate()",
              "checkpoint.commit(tx_id, state_vector)",
            ],
          },
          {
            title: "EVAL_BENCHMARK.JSON",
            subtitle: "Spec 02 // Accuracy & Latency",
            metric: "99.4% Precision",
            lines: [
              "P95 extraction: 610ms | Fallback rate: 0.6%",
              "Zero hallucinated schema mutations in 50k runs",
              "Audit log signed with SHA-256 hash chain",
            ],
          },
          {
            title: "ROI_TELEMETRY.LOG",
            subtitle: "Spec 03 // Production Impact",
            metric: "320 hrs/mo saved",
            lines: [
              "12 departments connected via REST & webhooks",
              "Automated ERP sync + Slack interactive approvals",
              "Uptime: 99.98% over rolling 180-day window",
            ],
          },
        ],
      },
      {
        id: "smartops",
        index: "02",
        title: "SmartOps",
        category: "AIOps Incident & Runbook Copilot",
        year: "2025",
        shortDescription:
          "Real-time telemetry copilot that correlates logs, metrics, and historical postmortems using hybrid vector search to diagnose production incidents and propose verified remediation diffs.",
        caseStudySummary:
          "Built for on-call engineering teams drowning in alert fatigue. SmartOps indexes runbooks, Kubernetes events, and Git commit graphs into Qdrant, surfacing root-cause hypotheses within 15 seconds of a PagerDuty trigger.",
        architecture: [
          "Streaming log ingestion pipeline via OpenTelemetry & Kafka into ClickHouse + Qdrant",
          "Reciprocal Rank Fusion (BM25 sparse + dense embeddings) with Cross-Encoder reranking",
          "Sandboxed dry-run command verifier before suggesting kubectl or Terraform rollbacks",
        ],
        outcomes: [
          "Cut Mean Time to Resolution (MTTR) by 57% across tier-1 microservices",
          "Deflected 68% of recurring L1 on-call escalations with cited runbook steps",
          "Indexed 4.2M+ log signatures and 1,800 engineering postmortems",
        ],
        tags: ["Qdrant", "Python", "TypeScript", "OpenTelemetry", "Next.js", "Kubernetes"],
        projectUrl: "https://github.com/alexmercer/smartops",
        caseStudyUrl: "#case-study-smartops",
        githubUrl: "https://github.com/alexmercer/smartops",
        sheets: [
          {
            title: "HYBRID_RETRIEVER.PY",
            subtitle: "Spec 01 // RRF + Reranker",
            metric: "-57% MTTR",
            lines: [
              "dense_hits = qdrant.search(vec, limit=25)",
              "sparse_hits = bm25.query(alert_fingerprint)",
              "reranked = cross_encoder.rank(rrf_merge)",
            ],
          },
          {
            title: "INCIDENT_GRAPH.MD",
            subtitle: "Spec 02 // Root-Cause Correlation",
            metric: "15s Diagnosis",
            lines: [
              "Correlates deploy diff #8841 -> OOMKilled pod",
              "Citations attached to every remediation step",
              "Read-only sandbox verification prior to execute",
            ],
          },
          {
            title: "CLUSTER_METRICS.CSV",
            subtitle: "Spec 03 // Alert Deflection",
            metric: "68% Deflected",
            lines: [
              "4.2M telemetry chunks indexed with HNSW",
              "Query latency P95: 190ms end-to-end",
              "Integrated with Slack, PagerDuty & GitHub PRs",
            ],
          },
        ],
      },
      {
        id: "resumelens",
        index: "03",
        title: "ResumeLens",
        category: "Semantic Talent & Rubric Engine",
        year: "2025",
        shortDescription:
          "Explainable AI talent evaluation suite that parses complex technical resumes against custom engineering rubrics, generating evidence-backed competency matrices and interview probes.",
        caseStudySummary:
          "Eliminates keyword-matching bias by evaluating verifiable engineering complexity, system scale, and domain depth. Produces transparent citations directly highlighted on the candidate's source document.",
        architecture: [
          "Multi-pass layout-preserving PDF parser with table and timeline normalization",
          "Rubric-calibrated structured output engine using Anthropic Claude tool-use",
          "Interactive Next.js split-pane evidence viewer with sub-second streaming annotations",
        ],
        outcomes: [
          "Accelerated technical screening velocity by 4.6x for hiring managers",
          "100% explainable scoring with zero black-box grades — every score cites source spans",
          "Processed 35,000+ candidate profiles with bias-audited evaluation prompts",
        ],
        tags: ["Claude API", "Next.js 15", "pgvector", "Tailwind CSS", "TypeScript", "Prisma"],
        projectUrl: "https://github.com/alexmercer/resumelens",
        caseStudyUrl: "#case-study-resumelens",
        githubUrl: "https://github.com/alexmercer/resumelens",
        sheets: [
          {
            title: "RUBRIC_EVALUATOR.TS",
            subtitle: "Spec 01 // Evidence Extraction",
            metric: "4.6x Faster",
            lines: [
              "schema.validate(competency_matrix, citations)",
              "highlight_span(pdf_coords, rubric_dimension)",
              "bias_guard.audit(anonymized_profile)",
            ],
          },
          {
            title: "COMPETENCY_MATRIX.JSON",
            subtitle: "Spec 02 // Explainable Scoring",
            metric: "100% Cited",
            lines: [
              "Distributed Systems: 4.8/5 [Cited: Line 14-22]",
              "RAG Evaluation: 4.9/5 [Cited: Line 31-40]",
              "Auto-generated tailored technical interview probes",
            ],
          },
          {
            title: "BATCH_PIPELINE.LOG",
            subtitle: "Spec 03 // Throughput & Cost",
            metric: "35k+ Profiles",
            lines: [
              "Prompt caching reduced token spend by 71%",
              "Streaming UI renders first insight in 420ms",
              "Exportable PDF & ATS webhook synchronization",
            ],
          },
        ],
      },
      {
        id: "cris",
        index: "04",
        title: "CRIS",
        category: "Clinical & Regulatory Intelligence System",
        year: "2024",
        shortDescription:
          "High-precision compliance RAG platform for clinical and regulatory documentation, featuring zero-hallucination citation enforcement, version diffing, and air-gapped LLM deployment support.",
        caseStudySummary:
          "CRIS (Clinical & Regulatory Intelligence System) enables compliance officers and researchers to query thousands of multi-hundred-page regulatory protocols with paragraph-level provenance and automated contradiction detection.",
        architecture: [
          "Hierarchical parent-child chunking with metadata filtering across 120k+ protocol pages",
          "Natural Language Inference (NLI) entailment verifier blocking unsupported claims",
          "Dual deployment mode: cloud API or self-hosted vLLM on NVIDIA L40S GPUs",
        ],
        outcomes: [
          "Reduced regulatory cross-reference audit cycles from 3 weeks to 4 hours",
          "99.8% citation faithfulness score on domain-specific RAGAS evaluation suite",
          "Full HIPAA/SOC2-aligned audit trail for every query and retrieved chunk",
        ],
        tags: ["vLLM", "LlamaIndex", "PyTorch", "FastAPI", "PostgreSQL", "React"],
        projectUrl: "https://github.com/alexmercer/cris-rag",
        caseStudyUrl: "#case-study-cris",
        githubUrl: "https://github.com/alexmercer/cris-rag",
        sheets: [
          {
            title: "NLI_ENTAILMENT.PY",
            subtitle: "Spec 01 // Zero-Hallucination Gate",
            metric: "99.8% Faithful",
            lines: [
              "for claim in response.claims:",
              "  score = nli_model.verify(claim, source_chunk)",
              "  assert score >= 0.96, 'Unverified claim blocked'",
            ],
          },
          {
            title: "HIERARCHICAL_INDEX.SQL",
            subtitle: "Spec 02 // Parent-Child Retrieval",
            metric: "120k+ Pages",
            lines: [
              "SELECT parent_doc, section_hash, cosine_sim",
              "FROM cris_chunks WHERE reg_version = '2026.1'",
              "Latency P95: 280ms across 1.4M vectors",
            ],
          },
          {
            title: "COMPLIANCE_AUDIT.LOG",
            subtitle: "Spec 03 // Regulatory Impact",
            metric: "3 wks -> 4 hrs",
            lines: [
              "Automated contradiction alerts across amendments",
              "Air-gapped vLLM inference at 82 tokens/sec",
              "Immutable cryptographic provenance ledger",
            ],
          },
        ],
      },
    ],
  },

  experience: {
    heading: "Experience.",
    description:
      "A progression across production AI engineering, full-stack architecture, and independent technical consulting.",
    items: [
      {
        id: "exp-aetherlabs",
        date: "2025 — PRESENT",
        title: "Senior AI Systems Engineer",
        organization: "AetherLabs AI",
        location: "San Francisco, CA",
        description:
          "Architecting enterprise RAG pipelines, multi-agent workflow automation, and low-latency evaluation infrastructure serving 40+ enterprise tenants.",
        highlights: [
          "Cut P95 retrieval latency from 1.4s to 310ms via hybrid pgvector + Qdrant indexing",
          "Led a team of 5 engineers building deterministic agentic workflows saving 10k+ client hours",
        ],
        badges: ["Current role", "Full-time"],
      },
      {
        id: "exp-freelance",
        date: "2023 — PRESENT",
        title: "Independent AI & Full-Stack Consultant",
        organization: "Mercer Systems Studio (Freelance)",
        location: "Remote / Global",
        description:
          "Partnering with seed-to-Series B startups to ship custom RAG copilots, internal automation pipelines, and high-craft Next.js web applications.",
        highlights: [
          "Delivered 14+ end-to-end production AI systems with 100% repeat or referral rate",
          "Built custom document extraction, voice agents, and interactive 3D web experiences",
        ],
        badges: ["Ongoing", "Freelance"],
        isFreelance: true,
      },
      {
        id: "exp-veridian",
        date: "2022 — 2025",
        title: "Full-Stack & ML Platform Engineer",
        organization: "Veridian Cloud Technologies",
        location: "New York, NY",
        description:
          "Developed real-time telemetry dashboards, distributed Node.js/FastAPI microservices, and automated anomaly detection pipelines.",
        highlights: [
          "Scaled event ingestion pipeline to 18,000 events/sec using Kafka, Redis, and ClickHouse",
          "Spearheaded migration to Next.js App Router and strict TypeScript monorepo tooling",
        ],
        badges: ["Full-time"],
      },
      {
        id: "exp-nova",
        date: "2021 — 2022",
        title: "Software Engineer",
        organization: "Nova Core Labs",
        location: "Austin, TX",
        description:
          "Built customer-facing analytics applications, REST/GraphQL APIs, and automated CI/CD deployment workflows.",
        highlights: [
          "Reduced frontend bundle weight by 42% and raised Lighthouse Performance to 96",
          "Implemented automated integration testing and preview environments on Vercel & AWS",
        ],
        badges: ["Full-time"],
      },
    ],
  },

  contact: {
    heading: "Let's talk.",
    subcopy: "HAVE A PIPELINE TO AUTOMATE OR A PRODUCT TO SHIP?",
    description:
      "Whether you need a production RAG architecture, custom workflow automation that eliminates hours of manual ops, or a high-craft full-stack application — reach out directly.",
    responseTime: "Typical response time: under 24 hours.",
  },

  footer: {
    copyright: "©2026",
    trafficNote: "Finally, some traffic coming to this site.",
  },

  socials: [
    {
      platform: "LinkedIn",
      label: "LinkedIn",
      handle: "/in/alexmercer",
      url: "https://linkedin.com/in/alexmercer",
    },
    {
      platform: "GitHub",
      label: "GitHub",
      handle: "@alexmercer",
      url: "https://github.com/alexmercer",
    },
    {
      platform: "Instagram",
      label: "Instagram",
      handle: "@alexmercer.dev",
      url: "https://instagram.com/alexmercer.dev",
    },
    {
      platform: "Upwork",
      label: "Upwork",
      handle: "Top Rated Plus",
      url: "https://www.upwork.com/freelancers/alexmercer",
    },
  ],

  aiAssistant: {
    assistantTitle: "Alex Mercer's AI Assistant",
    inputPlaceholder: "Ask about Alex Mercer…",
    thinkingText: "Thinking…",
    disclaimer:
      "AI assistant grounded exclusively on Alex Mercer's portfolio data. Responses may be summarized.",
    welcomeMessage:
      "Hello. I'm Alex Mercer's portfolio assistant. Ask me about his RAG architectures, featured projects (Workflow Automation, SmartOps, ResumeLens, CRIS), tech stack, or availability.",
    suggestedPrompts: [
      "What projects has Alex built with RAG?",
      "Summarize his tech stack & AI experience",
      "How does Workflow Automation save manual work?",
      "Is Alex available for freelance or full-time roles?",
    ],
  },
};
