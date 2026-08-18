import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import {
  MAX_FULL_LOCAL_BYTES,
  MAX_PREVIEW_BYTES,
  MAX_VIDEO_HEIGHT,
  MAX_VIDEO_WIDTH,
} from "./lib/constants.mjs";
import {
  POSTERS_DIR,
  PREVIEWS_DIR,
  PUBLIC_MEDIA_ROOT,
  REPO_ROOT,
  VIDEOS_DIR,
} from "./lib/paths.mjs";
import { probeVideo } from "./lib/ffmpeg.mjs";

const MASTER_PATTERNS = [
  /^media\/masters\//,
  /^media\/ingest\/.*\/master\.(mp4|mov)$/i,
  /master\.(mp4|mov|mkv|prores)$/i,
  /\.(ARW|CR3|CR2|NEF|DNG|RAW)$/i,
];

function listFiles(dir, acc = []) {
  if (!fs.existsSync(dir)) {
    return acc;
  }

  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      listFiles(fullPath, acc);
    } else {
      acc.push(fullPath);
    }
  }

  return acc;
}

function getGitTrackedFiles() {
  const result = spawnSync("git", ["ls-files"], {
    cwd: REPO_ROOT,
    encoding: "utf8",
  });

  if (result.status !== 0) {
    return [];
  }

  return result.stdout
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function probeImageDimensions(filePath) {
  const result = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height",
      "-of",
      "json",
      filePath,
    ],
    { encoding: "utf8" },
  );

  if (result.status !== 0) {
    return null;
  }

  const parsed = JSON.parse(result.stdout);
  const stream = parsed.streams?.[0];
  return {
    width: stream?.width ?? 0,
    height: stream?.height ?? 0,
  };
}

function validateVideoFile(filePath, rules) {
  const errors = [];
  const relative = path.relative(REPO_ROOT, filePath);

  if (!fs.existsSync(filePath)) {
    errors.push(`Missing video file: ${relative}`);
    return errors;
  }

  const stats = fs.statSync(filePath);
  const probe = probeVideo(filePath);

  if (probe.width > MAX_VIDEO_WIDTH || probe.height > MAX_VIDEO_HEIGHT) {
    errors.push(
      `${relative}: video exceeds 1080p (${probe.width}x${probe.height}).`,
    );
  }

  if (rules.kind === "preview" && stats.size > MAX_PREVIEW_BYTES) {
    errors.push(
      `${relative}: preview exceeds ${MAX_PREVIEW_BYTES} bytes (${stats.size}).`,
    );
  }

  if (rules.kind === "full" && rules.provider === "local" && stats.size > MAX_FULL_LOCAL_BYTES) {
    errors.push(
      `${relative}: local full video exceeds ${MAX_FULL_LOCAL_BYTES} bytes (${stats.size}). Move to R2 or re-encode.`,
    );
  }

  return errors;
}

function loadContentWorks() {
  const worksDir = path.join(REPO_ROOT, "content", "works", "items");
  if (!fs.existsSync(worksDir)) {
    return [];
  }

  return fs
    .readdirSync(worksDir)
    .filter((file) => file.endsWith(".ts") || file.endsWith(".json"))
    .map((file) => path.join(worksDir, file));
}

async function main() {
  const errors = [];
  const warnings = [];

  for (const tracked of getGitTrackedFiles()) {
    if (tracked.endsWith(".gitkeep")) {
      continue;
    }

    if (MASTER_PATTERNS.some((pattern) => pattern.test(tracked))) {
      errors.push(`Tracked master/original file must not be in Git: ${tracked}`);
    }

    if (/^public\/media\/videos\/.*\.mp4$/i.test(tracked)) {
      errors.push(
        `Tracked full video must not be in Git: ${tracked}. Use .gitignore and R2 for production.`,
      );
    }
  }

  for (const previewFile of listFiles(PREVIEWS_DIR)) {
    if (!previewFile.endsWith(".mp4")) {
      continue;
    }
    errors.push(...validateVideoFile(previewFile, { kind: "preview" }));
  }

  for (const fullFile of listFiles(VIDEOS_DIR)) {
    if (!fullFile.endsWith(".mp4")) {
      continue;
    }
    errors.push(...validateVideoFile(fullFile, { kind: "full", provider: "local" }));
  }

  for (const posterDirPath of fs.existsSync(POSTERS_DIR)
    ? fs.readdirSync(POSTERS_DIR, { withFileTypes: true })
    : []) {
    if (!posterDirPath.isDirectory()) {
      continue;
    }

    const slug = posterDirPath.name;
    const webpPath = path.join(POSTERS_DIR, slug, "poster.webp");
    if (!fs.existsSync(webpPath)) {
      errors.push(`Missing poster for slug "${slug}": ${path.relative(REPO_ROOT, webpPath)}`);
    }
  }

  const workFiles = loadContentWorks();
  for (const workFile of workFiles) {
    warnings.push(
      `Content work file found (${path.relative(REPO_ROOT, workFile)}). Ensure poster paths resolve and drafts are excluded at build time.`,
    );
  }

  if (!fs.existsSync(PUBLIC_MEDIA_ROOT)) {
    errors.push("Missing public/media directory.");
  }

  for (const file of listFiles(PUBLIC_MEDIA_ROOT)) {
    const relative = path.relative(REPO_ROOT, file);
    if (relative.includes("..")) {
      continue;
    }

    if (/\.(mp4|webp|avif|jpg|jpeg|png)$/i.test(file) && !fs.existsSync(file)) {
      errors.push(`Broken asset reference on disk: ${relative}`);
    }
  }

  if (errors.length > 0) {
    console.error("Media validation failed:\n");
    for (const error of errors) {
      console.error(`  ✗ ${error}`);
    }
    process.exit(1);
  }

  console.log("Media validation passed.");
  if (warnings.length > 0) {
    console.log("\nWarnings:");
    for (const warning of warnings) {
      console.log(`  ! ${warning}`);
    }
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
