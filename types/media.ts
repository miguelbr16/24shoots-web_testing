export type MediaProvider = "local" | "r2";

export type MediaRatio = "9:16" | "16:9" | "4:5" | "1:1";

export type PosterAsset = {
  src: string;
  width: number;
  height: number;
  ratio: MediaRatio;
  alt?: string;
  avifSrc?: string;
};

export type VideoAsset = {
  src: string;
  provider: MediaProvider;
  mimeType: "video/mp4";
  durationMs?: number;
};

export type StillAsset = {
  src: string;
  width: number;
  height: number;
  alt?: string;
  avifSrc?: string;
};

export type MediaAsset = {
  poster: PosterAsset;
  preview?: VideoAsset;
  full?: VideoAsset;
  stills?: StillAsset[];
};

export type ResolvedPosterAsset = PosterAsset & {
  resolvedSrc: string;
  resolvedAvifSrc?: string;
};

export type ResolvedVideoAsset = VideoAsset & {
  resolvedSrc: string;
};

export type ResolvedMediaAsset = {
  poster: ResolvedPosterAsset;
  preview?: ResolvedVideoAsset;
  full?: ResolvedVideoAsset;
  stills?: Array<StillAsset & { resolvedSrc: string; resolvedAvifSrc?: string }>;
};
