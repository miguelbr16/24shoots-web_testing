"use client";

import type { ResolvedPosterAsset } from "@/types/media";

type PosterImageProps = {
  poster: ResolvedPosterAsset;
  priority?: boolean;
  className?: string;
};

export function PosterImage({
  poster,
  priority = false,
  className = "",
}: PosterImageProps) {
  return (
    <picture className={`poster-image ${className}`.trim()}>
      {poster.resolvedAvifSrc ? (
        <source srcSet={poster.resolvedAvifSrc} type="image/avif" />
      ) : null}
      <source srcSet={poster.resolvedSrc} type="image/webp" />
      <img
        src={poster.resolvedSrc}
        alt={poster.alt ?? ""}
        width={poster.width}
        height={poster.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className="poster-image__img"
      />
    </picture>
  );
}
