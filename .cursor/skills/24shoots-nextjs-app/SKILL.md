---
name: 24shoots-nextjs-app
description: Convenciones Next.js 15 App Router de este repo (rutas, metadata, Server Components, noindex). Usar al crear páginas, layouts o metadata.
---

# Next.js App Router — 24SHOOTS

Stack: Next 15, React 19, TypeScript, `app/`. Skills Vercel `react-best-practices` aplican; esta skill gana en rutas y SEO.

## Server primero

- Páginas y layouts son Server Components por defecto.
- `"use client"` solo para player, hover/focus que necesite estado, o formularios interactivos.
- No importar un player pesado en el layout raíz.

## Rutas

| Job | Ruta |
|---|---|
| Obra | `/` `/trabajos` `/trabajos/[slug]` |
| Criterio | `/encargos` |
| Estudio / prototipos | `/estudio/*` → `robots: noindex` |
| Ads | `/landing/[intencion]` → noindex salvo decisión |
| Lead | `/hablar` |

## Metadata

- `generateMetadata` por página. Un H1 que coincida con la intención.
- Drafts y prototipos: `robots: { index: false, follow: false }`.
- Sitemap solo indexables. Canonical vía `metadataBase` en `app/layout.tsx`.

## Imágenes y vídeo

- `next/image` para fotos/posters cuando haya tamaño conocido.
- Vídeo: componente propio (`VideoPlayer`), no `<video>` suelto sin provider.
- Tipar JSON-LD con `schema-dts` cuando se toque `lib/seo`.

## Data

- Contenido en `content/**` (objetos TS), no CMS.
- No fetch client-side para el catálogo de obras.
