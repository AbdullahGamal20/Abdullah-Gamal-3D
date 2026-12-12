# 3D Portfolio — Next.js 16

A modern, scroll-driven 3D portfolio built with:

- **Next.js 16** (App Router, Turbopack, React 19)
- **React Three Fiber + Drei** for the WebGL scene
- **Framer Motion** for UI animation and the 3D tilt cards
- **Tailwind CSS v4** for styling
- **TypeScript**

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Make it yours

All text content lives in **`src/data/portfolio.ts`**: name, role, bio, skills, projects, experience, social links.

Colors and fonts are defined in `src/app/globals.css` (`@theme` block).

## How the 3D works

`src/components/three/Scene.tsx` renders a fixed full-screen canvas behind the page:

- A distorted metallic torus knot + wireframe cage + orbiting shapes
- The group drifts, scales and spins based on **scroll progress**
- The camera and object tilt with the **mouse** (parallax)
- Lighting uses procedural `Lightformer`s, so no external HDR file is downloaded
- Loaded with `dynamic(..., { ssr: false })` so it never blocks first paint

## Scripts

| Command             | What it does              |
| ------------------- | ------------------------- |
| `npm run dev`       | Start the dev server      |
| `npm run build`     | Production build          |
| `npm run start`     | Run the production build  |
| `npm run typecheck` | Type-check with TypeScript |

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com) — no configuration needed.
