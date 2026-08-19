---
name: 24shoots-seo-ads
description: SEO, schema, landings Ads y conversión para 24SHOOTS. Usar al crear páginas, metadata, FAQ, formularios o campañas.
---

# SEO + Ads + CRO

## HTML

La película encima. El guion en el HTML. Un H1. FAQ en `<details>` o texto DOM. No canvas para titulares.

## Indexación

- Publicados: indexables + VideoObject (name, thumbnailUrl, uploadDate, contentUrl o embedUrl).
- Drafts, prototipos (`/estudio/*`), landings de Ads: `noindex` salvo decisión SEO explícita.
- Sitemap solo indexables. Canonical. Organization + Breadcrumb.

## Arquitectura

| Job | Ruta |
|---|---|
| Obra | `/` `/trabajos` `/trabajos/[slug]` |
| Criterio | `/encargos` (mesa, no 6 cards) |
| Ads | `/landing/[intencion]` ≠ Home |
| Lead | `/hablar?encargo=` + UTM |

No doorway de ciudades. Local = Valencia + servicios reales.

## Ads

Message match: titular = anuncio. Nav mínima. CTA above-the-fold. Un servicio. Poster LCP. Medir CPL.

## Formulario

Obligatorios mínimos: nombre, email, tipo, qué necesitas. Resto opcional. Una columna en mobile.

## Prueba social

Sin permiso de cliente = no logos. Sin quotes “Nombre Apellido”. Cero es mejor que fake.
