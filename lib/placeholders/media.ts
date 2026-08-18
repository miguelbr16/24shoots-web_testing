import type { MediaRatio } from "@/types/media";
import { resolveMediaAsset } from "@/lib/media/resolve";
import type { ResolvedMediaAsset } from "@/types/media";

const PLACEHOLDER_DIMENSIONS: Record<
  MediaRatio,
  { width: number; height: number; src: string }
> = {
  "16:9": {
    width: 1920,
    height: 1080,
    src: "/media/placeholders/poster-16-9.svg",
  },
  "9:16": {
    width: 1080,
    height: 1920,
    src: "/media/placeholders/poster-9-16.svg",
  },
  "4:5": {
    width: 1080,
    height: 1350,
    src: "/media/placeholders/poster-4-5.svg",
  },
  "1:1": {
    width: 1080,
    height: 1080,
    src: "/media/placeholders/poster-1-1.svg",
  },
};

export function createPlaceholderMedia(ratio: MediaRatio): ResolvedMediaAsset {
  const dimensions = PLACEHOLDER_DIMENSIONS[ratio];

  return resolveMediaAsset({
    poster: {
      src: dimensions.src,
      width: dimensions.width,
      height: dimensions.height,
      ratio,
      alt: "",
    },
  });
}
