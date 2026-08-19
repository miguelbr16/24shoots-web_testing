---
name: 24shoots-oss-kit
description: Qué open source usar, recrear o prohibir en 24SHOOTS. Usar antes de npm install o de copiar un repo de efectos.
---

# Open source kit

Catálogo: `research/oss/README.md`. Clones: `bash research/oss/clone.sh`. Skills Vercel: `bash research/oss/sync-cursor-skills.sh`.

## Ya en la app (npm)

- `eslint` + `eslint-config-next` — lint, CWV, jsx-a11y
- `schema-dts` — tipos JSON-LD
- `sharp` — imágenes

## Usar (docs / nativo)

- CSS Scroll-driven Animations (MDN + Chrome + scroll-driven-animations.style)
- web.dev video + LCP + INP
- W3C C39 / WCAG 2.2.2
- Google VideoObject / schema.org Organization
- axe-core vía CLI o extensión, no como clone del monorepo
- Vercel Web Interface Guidelines (copia local en la skill `vercel-web-design-guidelines/references/command.md`)

## Recrear (no instalar el demo)

- clip-path / view-timeline (`view-template-animations`, Codrops como principio)
- View Transitions más adelante (`next-view-transitions` + skill Vercel — no dependencia hasta decisión)

## Prohibido npm

`gsap`, `lenis`, `three`, `@react-three/fiber`, `framer-motion`, `motion`, `react-bits`, `motion-primitives`, `gooey-react`, `liquid-gooey`, `juxtaposejs`, `tailwindcss`

## Antes de añadir una dependencia

1. ¿Lo hace CSS?
2. ¿Ayuda LCP/INP/SEO/conversión?
3. ¿Es el oficio (edición) o un efecto de UI?
4. Si es 3, no.

Licencias: preferir MIT / Apache-2.0. React Bits = MIT + Commons Clause — no.
