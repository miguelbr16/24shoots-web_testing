---
name: 24shoots-performance-media
description: LCP, CLS, INP, vídeo poster-first y un player activo para 24SHOOTS. Usar al tocar VideoPlayer, posters, hero o animaciones.
---

# Performance + media

Fuentes: web.dev (LCP, video, lazy video), Chrome scroll-driven docs.

## LCP

- El poster above-the-fold es el candidato LCP. `fetchPriority="high"`, no `loading="lazy"`.
- Preload del poster del hero si hace falta.
- No autoplay de vídeo full como LCP.

## Vídeo

- `preload="none"` + IntersectionObserver.
- Un vídeo activo (`ActiveVideoProvider`).
- Home: preview. Ficha: full o preview con controls.
- No embebidos YouTube/Vimeo en Home (INP).
- RAW→FINAL: dos posters, cero vídeos extra.

## CLS / INP

- `aspect-ratio` en frames antes de cargar.
- Animar `transform`/`opacity`/`clip-path`, no layout.
- CSS scroll-driven off-main-thread. No listeners de scroll pesados.

## Reduced motion

WCAG C39 + 2.2.2: REC blink y loops >5s deben poder pararse o no existir con `prefers-reduced-motion`.
