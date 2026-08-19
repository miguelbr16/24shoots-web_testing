# AGENTS.md

Instrucciones para agentes que trabajan en **24SHOOTS** (web).

## Cursor Cloud

`main` puede estar detrás de las ramas de feature. El app Next.js vive en ramas apiladas (`cursor/home-phase1-d8a5` es la base más completa commiteada). Este kit OSS se aplica encima de esa app.

- Node 20+ (la imagen trae 22). npm (`package-lock.json`).
- Pipeline de media opcional: FFmpeg + ffprobe + `sharp`.
- `npm ci` si existe lockfile; si no, `npm install`.

## Stack (no negociable)

- Next.js 15 App Router, React 19, TypeScript, **CSS nativo**.
- Sin Tailwind. Sin GSAP, Lenis, Framer Motion, Three.js, WebGL, React Bits, Motion Primitives, gooey/liquid, Juxtapose.

Detalle: `.cursor/rules/24shoots.mdc` (alwaysApply).

## Kit open source

Catálogo: `research/oss/README.md`.

```bash
bash research/oss/clone.sh              # clones de referencia (gitignored)
bash research/oss/sync-cursor-skills.sh # copia skills MIT de Vercel
npm run lint
```

Vendors en `research/oss/vendor/` — no se commitean, no se indexan (`.cursorignore`).

## Skills

Leer la skill **antes** de implementar en ese dominio:

| Skill | Cuándo |
|---|---|
| `24shoots-visual-language` | UI, motion, Home, corte |
| `24shoots-performance-media` | vídeo, LCP, player |
| `24shoots-seo-ads` | metadata, landings, schema |
| `24shoots-a11y` | teclado, reduced-motion, forms |
| `24shoots-css-native` | cualquier CSS |
| `24shoots-nextjs-app` | páginas, layouts, RSC |
| `24shoots-oss-kit` | antes de `npm install` o clonar un efecto |
| `vercel-react-best-practices` | rendimiento React/Next |
| `vercel-web-design-guidelines` | a11y/UX genérico (pierde vs overlay 24SHOOTS) |
| `vercel-composition-patterns` | APIs de componentes |
| `vercel-react-view-transitions` | solo referencia hasta decisión |

`vercel-optimize` vive en el clone (`research/oss/vendor/agent-skills`), no como skill activa.

Si una skill genérica pide un slider, cards de servicios, Tailwind o una lib de motion → **no**.

## Comandos

- Dev: `npm run dev` → http://localhost:3000
- Build: `npm run build` (prebuild valida media)
- Lint: `npm run lint`
- Types: `npx tsc --noEmit`
- Media: `npm run media:process -- <slug>` / `npm run media:validate`

## Producto

24SHOOTS es productora audiovisual. La web es una **obra**, no una plantilla negra ni una agencia 360.

`24 + SHOOTS → raya #E8833A → CORTE → media → siguiente obra`

La película encima. El guion en el HTML. Un H1. No inventar clientes, logos ni resultados.
