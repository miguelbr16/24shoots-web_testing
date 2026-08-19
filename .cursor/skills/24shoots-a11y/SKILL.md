---
name: 24shoots-a11y
description: Accesibilidad WCAG para 24SHOOTS (vídeo, motion, teclado, HTML semántico). Usar al tocar players, hero, formularios, focus o prefers-reduced-motion.
---

# Accesibilidad 24SHOOTS

Fuente: WCAG 2.2, `eslint-config-next` (jsx-a11y), skill Vercel `web-design-guidelines` (gana 24SHOOTS si hay conflicto visual).

## HTML

- Un `h1` por página. Titulares en el DOM, no solo en canvas/CSS content.
- Controles reales: `a`, `button`, `details`, `input`. No divs clicables.
- `lang="es"` en `html`.
- Focus visible. Nunca `outline: none` sin reemplazo.

## Vídeo y motion

- Poster es LCP; el vídeo no es el único contenido.
- `prefers-reduced-motion: reduce` → estado final, sin blink REC, sin loops infinitos de UI.
- WCAG 2.2.2: animación >5s se puede pausar o no existe con reduced motion.
- Un vídeo activo. No autoplay con sonido.

## Media

- `alt` en fotos. Vídeo: título visible + transcript/descripción en ficha cuando exista.
- Metadata de ratio/duración: visible en el frame o `sr-only` si es SEO, no duplicar.

## Formularios (`/hablar`)

- Labels asociados. Errores junto al campo. `autocomplete` en nombre/email.
- Una columna en mobile. Obligatorios mínimos, resto opcional.

## Auditoría

`npx eslint .` cubre jsx-a11y. Para runtime: axe DevTools o `@axe-core/cli` contra el preview, sin clonar el monorepo de axe.
