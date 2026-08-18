import type {
  MediaAsset,
  MediaProvider,
  ResolvedMediaAsset,
  ResolvedPosterAsset,
  ResolvedVideoAsset,
  StillAsset,
} from "@/types/media";

const MEDIA_BASE: Record<MediaProvider, string> = {
  local: "",
  r2: process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "",
};

function joinBase(base: string, src: string): string {
  if (!base) {
    return src.startsWith("/") ? src : `/${src}`;
  }

  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  const normalizedSrc = src.startsWith("/") ? src : `/${src}`;
  return `${normalizedBase}${normalizedSrc}`;
}

export function resolveMediaSrc(
  src: string,
  provider: MediaProvider = "local",
): string {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }

  if (provider === "r2" && !MEDIA_BASE.r2) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        `[media] NEXT_PUBLIC_R2_PUBLIC_URL is not set; falling back to local path for "${src}".`,
      );
    }
    return joinBase("", src);
  }

  return joinBase(MEDIA_BASE[provider], src);
}

function resolvePoster(poster: MediaAsset["poster"]): ResolvedPosterAsset {
  return {
    ...poster,
    resolvedSrc: resolveMediaSrc(poster.src, "local"),
    resolvedAvifSrc: poster.avifSrc
      ? resolveMediaSrc(poster.avifSrc, "local")
      : undefined,
  };
}

function resolveVideo(video: NonNullable<MediaAsset["preview"]>): ResolvedVideoAsset {
  return {
    ...video,
    resolvedSrc: resolveMediaSrc(video.src, video.provider),
  };
}

function resolveStill(still: StillAsset) {
  return {
    ...still,
    resolvedSrc: resolveMediaSrc(still.src, "local"),
    resolvedAvifSrc: still.avifSrc
      ? resolveMediaSrc(still.avifSrc, "local")
      : undefined,
  };
}

export function resolveMediaAsset(asset: MediaAsset): ResolvedMediaAsset {
  return {
    poster: resolvePoster(asset.poster),
    preview: asset.preview ? resolveVideo(asset.preview) : undefined,
    full: asset.full ? resolveVideo(asset.full) : undefined,
    stills: asset.stills?.map(resolveStill),
  };
}
