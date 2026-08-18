import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  FULL_VIDEO_CRF,
  MAX_VIDEO_HEIGHT,
  MAX_VIDEO_WIDTH,
  POSTER_MAX_WIDTH,
  PREVIEW_DURATION_SEC,
  PREVIEW_MAX_HEIGHT,
  PREVIEW_VIDEO_CRF,
} from "./lib/constants.mjs";
import {
  fullVideoPath,
  posterDir,
  previewPath,
  ratioToFolder,
} from "./lib/paths.mjs";
import {
  getPosterTimestampSec,
  probeVideo,
  requireFfmpeg,
  runFfmpeg,
} from "./lib/ffmpeg.mjs";

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function findMaster(slug) {
  const candidates = [
    path.join("media", "ingest", slug, "master.mp4"),
    path.join("media", "ingest", slug, "master.mov"),
    path.join("media", "masters", slug, "master.mp4"),
    path.join("media", "masters", slug, "master.mov"),
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    `No master video found for "${slug}". Place master.mp4 in media/ingest/${slug}/ or media/masters/${slug}/`,
  );
}

function inferRatio(width, height) {
  const value = width / height;
  const options = [
    ["9:16", 9 / 16],
    ["16:9", 16 / 9],
    ["4:5", 4 / 5],
    ["1:1", 1],
  ];
  return options.reduce((best, current) =>
    Math.abs(current[1] - value) < Math.abs(best[1] - value) ? current : best,
  )[0];
}

export async function processVideo(slug, options = {}) {
  requireFfmpeg();

  const masterPath = options.input ?? findMaster(slug);
  const probe = probeVideo(masterPath);
  const ratio = options.ratio ?? inferRatio(probe.width, probe.height);
  const ratioFolder = ratioToFolder(ratio);
  const posterTimestamp = getPosterTimestampSec(probe.durationMs);

  const posterOutputDir = posterDir(slug);
  const posterWebpPath = path.join(posterOutputDir, "poster.webp");
  const previewOutputPath = previewPath(slug);
  const fullOutputPath = fullVideoPath(slug, ratioFolder);

  ensureDir(posterOutputDir);
  ensureDir(path.dirname(previewOutputPath));
  ensureDir(path.dirname(fullOutputPath));

  runFfmpeg([
    "-y",
    "-ss",
    String(posterTimestamp),
    "-i",
    masterPath,
    "-frames:v",
    "1",
    "-vf",
    `scale='min(${POSTER_MAX_WIDTH},iw)':-2`,
    posterWebpPath,
  ]);

  runFfmpeg([
    "-y",
    "-ss",
    String(posterTimestamp),
    "-i",
    masterPath,
    "-t",
    String(PREVIEW_DURATION_SEC),
    "-vf",
    `scale='min(${PREVIEW_MAX_HEIGHT},ih)':-2`,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    String(PREVIEW_VIDEO_CRF),
    "-an",
    "-movflags",
    "+faststart",
    previewOutputPath,
  ]);

  runFfmpeg([
    "-y",
    "-i",
    masterPath,
    "-vf",
    `scale='min(${MAX_VIDEO_WIDTH},iw)':min'(${MAX_VIDEO_HEIGHT},ih)':force_original_aspect_ratio=decrease`,
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    String(FULL_VIDEO_CRF),
    "-c:a",
    "aac",
    "-b:a",
    "128k",
    "-movflags",
    "+faststart",
    fullOutputPath,
  ]);

  const previewProbe = probeVideo(previewOutputPath);
  const fullProbe = probeVideo(fullOutputPath);

  return {
    slug,
    ratio,
    source: masterPath,
    outputs: {
      poster: posterWebpPath,
      preview: previewOutputPath,
      full: fullOutputPath,
    },
    probe: {
      source: probe,
      preview: previewProbe,
      full: fullProbe,
    },
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/media/process-video.mjs <slug>");
    process.exit(1);
  }

  processVideo(slug)
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((error) => {
      console.error(error.message);
      process.exit(1);
    });
}
