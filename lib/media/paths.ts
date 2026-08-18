import path from "node:path";

export const REPO_ROOT = process.cwd();

export const MEDIA_ROOT = path.join(REPO_ROOT, "media");
export const MASTERS_DIR = path.join(MEDIA_ROOT, "masters");
export const INGEST_DIR = path.join(MEDIA_ROOT, "ingest");
export const MANIFEST_DIR = path.join(MEDIA_ROOT, "manifest");
export const TMP_DIR = path.join(MEDIA_ROOT, ".tmp");

export const PUBLIC_MEDIA_ROOT = path.join(REPO_ROOT, "public", "media");
export const POSTERS_DIR = path.join(PUBLIC_MEDIA_ROOT, "posters");
export const PREVIEWS_DIR = path.join(PUBLIC_MEDIA_ROOT, "previews");
export const VIDEOS_DIR = path.join(PUBLIC_MEDIA_ROOT, "videos");

export function posterDir(slug: string): string {
  return path.join(POSTERS_DIR, slug);
}

export function previewPath(slug: string): string {
  return path.join(PREVIEWS_DIR, slug, "preview.mp4");
}

export function fullVideoPath(slug: string, ratioFolder: string): string {
  return path.join(VIDEOS_DIR, ratioFolder, `${slug}.mp4`);
}

export function publicPosterWebp(slug: string): string {
  return `/media/posters/${slug}/poster.webp`;
}

export function publicPosterAvif(slug: string): string {
  return `/media/posters/${slug}/poster.avif`;
}

export function publicPreview(slug: string): string {
  return `/media/previews/${slug}/preview.mp4`;
}

export function publicFullVideo(slug: string, ratioFolder: string): string {
  return `/media/videos/${ratioFolder}/${slug}.mp4`;
}

export function ratioToFolder(ratio: string): string {
  return ratio.replace(":", "-");
}
