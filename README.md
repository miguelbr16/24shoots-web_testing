# 24SHOOTS — Media pipeline

Infraestructura de media para la web de 24SHOOTS. Coste objetivo: **0 €**.

## Requisitos locales

- **Node.js** 20+
- **FFmpeg** + **ffprobe** en PATH
- **npm install** (incluye Sharp para imágenes)

## 1. Dónde poner masters

Nunca dentro de Git. Usa una de estas rutas:

```text
media/ingest/<slug>/master.mp4     # vídeo
media/ingest/<slug>/photos/*.jpg   # fotos
```

Alternativa fuera del flujo de ingest:

```text
media/masters/<slug>/master.mp4
```

Los originales 4K / ProRes / RAW permanecen **solo en tu máquina** o almacenamiento externo del cliente.

## 2. Cómo procesarlos

```bash
npm run media:process -- <slug>
```

Detecta automáticamente vídeo o foto y genera derivados optimizados.

Comandos directos:

```bash
npm run media:process:video -- <slug>
npm run media:process:photo -- <slug>
```

## 3. Qué archivos se generan

### Vídeo (`process-video`)

| Salida | Ruta | Perfil |
|---|---|---|
| Poster | `public/media/posters/<slug>/poster.webp` | frame ~12 %, max 1920 px |
| Preview | `public/media/previews/<slug>/preview.mp4` | 720p, 5 s, H.264, sin audio, faststart |
| Full web | `public/media/videos/<ratio>/<slug>.mp4` | 1080p max, H.264, faststart |

### Foto (`process-photo`)

| Salida | Ruta |
|---|---|
| Poster WebP | `public/media/posters/<slug>/poster.webp` |
| Poster AVIF | `public/media/posters/<slug>/poster.avif` |

Manifest opcional: `media/manifest/<slug>.json` (gitignored).

## 4. Qué entra en Git

| Sí | No |
|---|---|
| `public/media/posters/**` (WebP/AVIF) | `media/masters/**` |
| `public/media/previews/**` si ≤ 1,5 MB | `media/ingest/**` (masters) |
| Contratos en `content/` (futuro) | `public/media/videos/**` (full mp4) |
| Scripts y componentes | Originales 4K / RAW |

## 5. Qué nunca entra en Git

- Masters y originales
- Vídeos completos optimizados (desarrollo local → `.gitignore`)
- En producción, los full irán a **Cloudflare R2 Free** (fase posterior)

## Validación

```bash
npm run media:validate
```

Comprueba:

- previews ≤ 1,5 MB
- vídeos ≤ 1080p
- full local ≤ 15 MB (si existe)
- posters existentes por carpeta
- masters / full mp4 no trackeados por Git

Se ejecuta también antes de `npm run build` (`prebuild`).

## Variables de entorno (fase R2, no configurar aún)

```env
NEXT_PUBLIC_R2_PUBLIC_URL=https://media.example.com
```

En content, usar `provider: "r2"` para vídeos completos. Los componentes no cambian.

## Componentes React

```text
components/media/
  MediaFrame.tsx          # Ratios 9:16, 16:9, 4:5, 1:1
  PosterImage.tsx         # picture WebP/AVIF
  VideoPlayer.tsx         # lazy, un activo, prefers-reduced-motion
  ActiveVideoProvider.tsx
  CutSequence.tsx         # base de cortes Home
```

## Contrato TypeScript

Ver `types/media.ts` y `lib/media/resolve.ts`.

```ts
import { resolveMediaAsset } from "@/lib/media";
import type { MediaAsset } from "@/types/media";
```

## Ejemplo rápido (desarrollo)

```bash
mkdir -p media/ingest/demo-sample
ffmpeg -f lavfi -i testsrc=size=1280x720:rate=30 -t 6 \
  -c:v libx264 -pix_fmt yuv420p media/ingest/demo-sample/master.mp4
npm run media:process -- demo-sample
npm run media:validate
```
