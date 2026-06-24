# Suyash Dhir - Portfolio

Full-stack autonomy portfolio: Next.js 16, React 19, TypeScript, Tailwind, Framer Motion,
and a React Three Fiber hero scene. Built around one identity — **perception → planning →
actuation** instead of a generic "skills + projects" template.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run build
npm run start
```

## Deploying (Vercel)

1. Push this folder to a GitHub repo.
2. Import the repo at vercel.com/new — no config needed, Vercel auto-detects Next.js.
3. Update `metadataBase` in `app/layout.tsx` and the URLs in `app/sitemap.ts` /
   `app/robots.ts` to your real production domain before going live.

## Project structure

```
app/                 routes, layout, metadata, SEO (sitemap.ts, robots.ts)
components/          one component per section (Hero, Pipeline, Skills, Projects, Timeline, Contact)
  ArmScene.tsx        the R3F hero scene (signature visual)
  ProjectCard.tsx      expandable case-study card
lib/data.ts          single source of truth for all resume-derived content
public/              static assets, including the downloadable resume PDF
```

To edit any content (projects, timeline, skills, contact links), edit `lib/data.ts` only —
nothing is hardcoded in the components.

## Stack notes

- Three.js hero is intentionally not a generic "AI brain made of particles" — it's a
  procedurally-built 5-joint arm wireframe color-ramped across the perception → planning →
  actuation pipeline, so the signature visual is actually about the content rather than a
  decorative effect.
- Deliberately **not** using GSAP + Lenis + Motion One on top of Framer Motion + R3F — that
  combination fights itself on scroll performance, especially on mobile. One animation system
  (Framer Motion) handles all UI motion; R3F handles only the hero canvas.
- Fonts are self-hosted via `@fontsource` rather than `next/font/google`, so there's no
  external font request at runtime.
