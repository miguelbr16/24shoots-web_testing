import path from "node:path";

export const REPO_ROOT = process.cwd();
export const PUBLIC_MEDIA_ROOT = path.join(REPO_ROOT, "public", "media");
export const POSTERS_DIR = path.join(PUBLIC_MEDIA_ROOT, "posters");
export const PREVIEWS_DIR = path.join(PUBLIC_MEDIA_ROOT, "previews");
export const VIDEOS_DIR = path.join(PUBLIC_MEDIA_ROOT, "videos");

export function posterDir(slug) {
  return path.join(POSTERS_DIR, slug);
}

export function previewPath(slug) {
  return path.join(PREVIEWS_DIR, slug, "preview.mp4");
}

export function fullVideoPath(slug, ratioFolder) {
  return path.join(VIDEOS_DIR, ratioFolder, `${slug}.mp4`);
}

export function ratioToFolder(ratio) {
  return ratio.replace(":", "-");
}
