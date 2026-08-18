import type { MediaRatio } from "@/types/media";

const RATIO_VALUES: Record<MediaRatio, number> = {
  "9:16": 9 / 16,
  "16:9": 16 / 9,
  "4:5": 4 / 5,
  "1:1": 1,
};

export function getAspectRatioValue(ratio: MediaRatio): number {
  return RATIO_VALUES[ratio];
}

export function getAspectRatioCss(ratio: MediaRatio): string {
  return String(getAspectRatioValue(ratio));
}

export function inferRatioFromDimensions(
  width: number,
  height: number,
): MediaRatio {
  if (width <= 0 || height <= 0) {
    return "16:9";
  }

  const value = width / height;
  const candidates: Array<{ ratio: MediaRatio; value: number }> = [
    { ratio: "9:16", value: 9 / 16 },
    { ratio: "16:9", value: 16 / 9 },
    { ratio: "4:5", value: 4 / 5 },
    { ratio: "1:1", value: 1 },
  ];

  return candidates.reduce((best, candidate) =>
    Math.abs(candidate.value - value) < Math.abs(best.value - value)
      ? candidate
      : best,
  ).ratio;
}

export function getMediaFrameClassName(ratio: MediaRatio): string {
  return `media-frame media-frame--${ratio.replace(":", "-")}`;
}
