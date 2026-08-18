import { spawnSync } from "node:child_process";

export function requireFfmpeg() {
  const result = spawnSync("ffmpeg", ["-version"], { stdio: "ignore" });
  if (result.error || result.status !== 0) {
    throw new Error(
      "FFmpeg is required but was not found. Install FFmpeg and ensure it is on your PATH.",
    );
  }
}

export function runFfmpeg(args) {
  const result = spawnSync("ffmpeg", args, {
    stdio: ["ignore", "pipe", "pipe"],
    encoding: "utf8",
  });

  if (result.status !== 0) {
    throw new Error(
      `FFmpeg failed:\n${result.stderr ?? result.stdout ?? "Unknown error"}`,
    );
  }
}

export function probeVideo(filePath) {
  const result = spawnSync(
    "ffprobe",
    [
      "-v",
      "error",
      "-select_streams",
      "v:0",
      "-show_entries",
      "stream=width,height",
      "-show_entries",
      "format=duration",
      "-of",
      "json",
      filePath,
    ],
    { encoding: "utf8" },
  );

  if (result.status !== 0) {
    throw new Error(`ffprobe failed for ${filePath}: ${result.stderr}`);
  }

  const parsed = JSON.parse(result.stdout);
  const stream = parsed.streams?.[0];
  const width = stream?.width ?? 0;
  const height = stream?.height ?? 0;
  const durationSec = Number(parsed.format?.duration ?? 0);

  return {
    width,
    height,
    durationMs: Math.round(durationSec * 1000),
  };
}

export function getPosterTimestampSec(durationMs) {
  const durationSec = durationMs / 1000;
  if (durationSec <= 1) {
    return 0.1;
  }
  return Math.max(0.1, durationSec * 0.12);
}
