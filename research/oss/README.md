# Open source — kit web 24SHOOTS

Referencia local para agentes y humanos. **No** son dependencias de la app salvo lo listado en `package.json`.

```bash
bash research/oss/clone.sh
bash research/oss/sync-cursor-skills.sh
```

Vendors: `research/oss/vendor/` (gitignored, no indexar).

## Instalar en la app (npm)

| Paquete | Licencia | Para qué |
|---|---|---|
| `eslint` + `eslint-config-next` | MIT | Lint + Core Web Vitals + jsx-a11y |
| `schema-dts` | Apache-2.0 | Tipos TypeScript para JSON-LD |
| `sharp` | Apache-2.0 | Ya está: posters/imagenes |
| `next` / `react` | MIT | Stack |

No instalar: `gsap`, `lenis`, `three`, `@react-three/fiber`, `framer-motion`, `motion`, `react-bits`, `motion-primitives`, `gooey-react`, `liquid-gooey`, `juxtaposejs`, `tailwindcss`.

## Usar (docs / plataforma, no clone)

| Recurso | URL | Para qué |
|---|---|---|
| CSS Scroll-driven | https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations | Hero, wipe, mesa cut |
| Chrome SDA | https://developer.chrome.com/docs/css-ui/scroll-driven-animations | `view-timeline`, ranges |
| Demos Bramus | https://scroll-driven-animations.style/ | Laboratorio CSS |
| Video performance | https://web.dev/learn/performance/video-performance | LCP poster, lazy video |
| LCP | https://web.dev/articles/optimize-lcp | Core Web Vitals |
| INP | https://web.dev/articles/optimize-inp | Players, hidratar poco |
| Reduced motion | https://www.w3.org/WAI/WCAG22/Techniques/css/C39 | Fallback |
| Pause/stop/hide | https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide | REC, loops |
| VideoObject | https://developers.google.com/search/docs/appearance/structured-data/video | Fichas publicadas |
| Organization | https://schema.org/Organization | JSON-LD |
| axe-core | https://github.com/dequelabs/axe-core | Auditoría a11y (CLI, no clone del monorepo) |
| Next metadata | https://nextjs.org/docs/app/building-your-application/optimizing/metadata | `generateMetadata` |

## Recrear (clon local)

| Repo | Licencia | Extraer | No copiar |
|---|---|---|---|
| [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | MIT | Skills React/Next/a11y | React Native, handbook de Vercel, deploy claimable |
| [web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines) | MIT | a11y/UX review | Pierde vs overlay 24SHOOTS si pide UI genérica |
| [web-vitals](https://github.com/GoogleChrome/web-vitals) | Apache-2.0 | Métricas CWV | No hace falta el paquete hasta analytics |
| [schema-dts](https://github.com/google/schema-dts) | Apache-2.0 | Tipos JSON-LD | — |
| [view-template-animations](https://github.com/chunkydotdev/view-template-animations) | MIT | `view-timeline` CSS | Efectos decorativos de demo |
| [next-view-transitions](https://github.com/shuding/next-view-transitions) | MIT | API App Router | No instalar hasta que se decida Fase 2+ |
| [sda-utilities](https://github.com/bramus/sda-utilities) | MIT | Cómo se piensa SDA | Preferir CSS puro; no npm |
| [TextClipScroll](https://github.com/codrops/TextClipScroll) | MIT | Idea clip-path texto | **GSAP** — reescribir en CSS o nada |

## Skills Cursor (committed)

Overlay 24SHOOTS (siempre gana si hay conflicto):

- `24shoots-visual-language`
- `24shoots-performance-media`
- `24shoots-seo-ads`
- `24shoots-a11y`
- `24shoots-css-native`
- `24shoots-nextjs-app`
- `24shoots-oss-kit`

Vendored desde Vercel (MIT), sincronizadas con `sync-cursor-skills.sh`:

- `vercel-react-best-practices`
- `vercel-web-design-guidelines`
- `vercel-composition-patterns`
- `vercel-react-view-transitions` (referencia; no implementar sin decisión)

`vercel-optimize` se queda en `research/oss/vendor/agent-skills` (no se copia a `.cursor/skills`: es un playbook de coste Vercel, no del oficio 24SHOOTS).

## Prohibido (no clonar / no npm)

`gsap`, `lenis`, `three`, `framer-motion`, `react-bits`, `motion-primitives`, `gooey-react`, `liquid-gooey`, `juxtaposejs`, `tailwindcss`

Ver skill `24shoots-oss-kit` y regla `.cursor/rules/24shoots.mdc`.
