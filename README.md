# Monochrome AI & Full-Stack Portfolio

A strictly monochrome personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **GSAP + ScrollTrigger**, **Lenis**, and **Three.js (`@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`)**.

---

## Features & Visual Architecture

- **Strictly Monochrome Palette**: Charcoal primary background (`#262626`), off-white text (`#f5f5f5`), grey secondary (`#9a9a9a`), near-black footer (`#050308`), subtle film-grain overlay, thin `1px` structural dividers, and grayscale imagery.
- **Light / Dark Inversion**: Instant theme toggle in the floating pill navbar that inverts both CSS variables and 3D React Three Fiber scene materials.
- **Interactive 3D Assets (React Three Fiber)**:
  1. **Hero 3D Sculpture**: Floating chrome and wireframe architectural core (`MeshTransmissionMaterial` + orbiting rings) reacting to mouse parallax, idle rotation, and GSAP scroll progress.
  2. **Tech Stack 3D Cluster**: Floating geometric primitives and extruded 3D typography (`<Float>`, `<Text3D>`) drifting gently.
  3. **3D Project Folder Cards**: Four interactive 3D folders (*Workflow Automation*, *SmartOps*, *ResumeLens*, *CRIS*) that tilt open on hover/click with three internal specification sheets fanning out in 3D perspective.
  4. **Footer Watermark & Crowd Illustration**: Huge faint name watermark paired with a continuous monochrome line-art crowd illustration.
- **Performance & Accessibility Guardrails**:
  - Dynamic `<Canvas>` import with `ssr: false` wrapped in `<Suspense>`
  - `dpr` capped at `[1, 1.5]`
  - `IntersectionObserver` switches `frameloop` to `"demand"` when off-screen and pauses rendering when the browser tab is hidden
  - Automatic lightweight static fallback on mobile/low-end devices or when `prefers-reduced-motion: reduce` is enabled
- **Global UI Components**:
  - Glitch & scanline `< SOFTWARE ENGINEER />` intro preloader (`{{ /AI & FULL-STACK DEVELOPMENT }}`, `©2026`)
  - Fixed top-center blurred dark-glass pill navbar (`About`, `Skills`, `Projects`, `Experience`, `Freelance`, `Contact`)
  - Custom monochrome difference-blend cursor (hidden on touch devices)
  - Streaming AI Assistant widget (`[Name]'s AI Assistant`) backed by `app/api/chat/route.ts`

---

## Quick Start

### 1. Install dependencies

```bash
pnpm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Edit `.env.local` and optionally provide your LLM key for the AI Assistant:

```env
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-sonnet-latest
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

> **Note:** If `ANTHROPIC_API_KEY` (or `OPENAI_API_KEY`) is omitted, `/api/chat` automatically falls back to a profile-grounded token streaming engine so the assistant works out of the box in local previews and zero-config deployments.

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Production build & lint verification

```bash
pnpm lint
pnpm build
pnpm start
```

---

## Customizing Your Content (`/data/profile.ts`)

All personal data (`[Name]`, `[Company]`, `[Role]`, `[City, Country]`, bio, tagline, tech stack categories, featured projects, experience timeline, socials, and AI assistant prompts) lives in a single typed file:

- [`data/profile.ts`](./data/profile.ts)

Edit the `profile` object in `data/profile.ts` and both the UI sections and the AI assistant's grounding system prompt will update automatically.

---

## How to Swap the 3D Models (`/public/models/*.glb`)

By default, the portfolio renders zero-dependency procedural monochrome geometry (`Icosahedron`, `TorusKnot`, `Octahedron`, extruded `Text3D`) so it runs immediately without external downloads.

To use your own custom `.glb` models:

1. Download or export a model (`.glb`) from free sources:
   - [Sketchfab (CC0 / CC-BY)](https://sketchfab.com)
   - [Poly Pizza](https://poly.pizza)
   - [Spline (Export to GLTF/GLB)](https://spline.design)
2. Compress the `.glb` to `< 1.5 MB` using Draco or meshopt compression:
   ```bash
   npx @gltf-transform/cli optimize input.glb public/models/hero.glb --compress draco
   ```
3. Place your files in `/public/models/`:
   - `/public/models/hero.glb` → Open [`components/three/HeroScene.tsx`](./components/three/HeroScene.tsx) and set `USE_CUSTOM_HERO_GLB = true`.
   - `/public/models/tech-cluster.glb` → Open [`components/three/TechClusterScene.tsx`](./components/three/TechClusterScene.tsx) and set `USE_CUSTOM_TECH_GLB = true`.

---

## Deploy to Vercel

This project is engineered for **zero-configuration deployment on Vercel**:

1. **Push your repository to GitHub**:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git branch -M main
   git push -u origin main
   ```
2. **Import into Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new) and select **Import Git Repository**.
   - Choose your GitHub repository. Vercel automatically detects **Next.js 15** and `pnpm`.
3. **Add Environment Variables**:
   - In **Project Settings → Environment Variables**, add:
     - `ANTHROPIC_API_KEY` (your Anthropic API key for live Claude streaming)
     - `NEXT_PUBLIC_SITE_URL` (your production domain, e.g., `https://yourname.vercel.app`)
4. **Click Deploy**:
   - Vercel builds and deploys your site globally across its Edge Network.
5. **Automatic Redeploy on Push**:
   - Every subsequent `git push origin main` automatically triggers a new production build and zero-downtime deployment on Vercel. Pull requests automatically receive isolated Preview URLs.
