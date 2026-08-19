---
name: 24shoots-visual-language
description: Sistema visual CORTE de 24SHOOTS — hero scroll-driven, raya naranja, metadata, wipe, mesa de entrega. Usar al diseñar o implementar UI, motion o Home.
---

# Visual language 24SHOOTS

## Sistema

`24 + SHOOTS → raya #E8833A → CORTE → media → siguiente obra`

Tokens: `--cut-color: #e8833a`, `--cut-line-height: 2px`, Space Grotesk + IBM Plex Mono.

## Motion permitido

- CSS `animation-timeline` / `view-timeline` / `clip-path`.
- Wipe-in al entrar; no wipe-out agresivo.
- `prefers-reduced-motion: reduce` → estado final estático.
- `@supports not (animation-timeline: view())` → fallback estático.

## Motion prohibido

GSAP, Lenis, Framer Motion, Three, WebGL, React Bits, gooey, scroll hijack, slider 50/50 genérico.

## Componentes existentes

- `HomeHeroExperiment` + `home-hero-experiment.css` — identidad que se monta (no reescribir estático).
- `CutLine` + `cut-system.css`
- `MediaMetadata` en el frame, no caption duplicado (sr-only para SEO).
- Prototipo mesa: `/estudio/entrega` — no integrar en Home hasta decisión.

## Pregunta de corte

¿Esto parece una pieza de 24SHOOTS o una interacción bonita? Si lo segundo, no implementar.
