---
name: 24shoots-css-native
description: CSS nativo de 24SHOOTS — tokens, archivos por componente, scroll-driven, sin Tailwind. Usar al añadir o cambiar estilos.
---

# CSS nativo

No Tailwind. No CSS-in-JS. No módulos de utilidad tipo Open Props como dependencia (los tokens ya están en `app/globals.css`).

## Dónde va el CSS

- Tokens globales: `app/globals.css` (`--cut-color: #e8833a`, colores, espacios, fuentes).
- Un `.css` al lado del componente (`home-hero-experiment.css`, `cut-system.css`, `media.css`).
- Importar el CSS desde el componente o el layout. No un mega-archivo nuevo.

## Motion

```css
@keyframes cut-wipe {
  from { clip-path: inset(0 100% 0 0); }
  to { clip-path: inset(0 0 0 0); }
}

.cut {
  animation: cut-wipe linear both;
  animation-timeline: view();
  animation-range: entry 0% entry 40%;
}
```

- `transform` / `opacity` / `clip-path`. No animar `top`/`height`.
- `@supports not (animation-timeline: view())` → estático.
- `prefers-reduced-motion: reduce` → apagar.

## Layout

- `aspect-ratio` en frames de media **antes** de que cargue el asset (CLS).
- No duplicar DOM por breakpoint; un árbol, CSS que recompone.
- Hover nunca es el único mecanismo (keyboard + touch).

## Pregunta

¿Esto se resuelve con 20 líneas de CSS del sistema CORTE? Si sí, no hay paquete.
