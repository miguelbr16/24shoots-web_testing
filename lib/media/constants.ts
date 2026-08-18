/** Maximum preview file size allowed in Git (bytes). */
export const MAX_PREVIEW_BYTES = 1.5 * 1024 * 1024;

/** Maximum local full video size before validation fails (bytes). */
export const MAX_FULL_LOCAL_BYTES = 15 * 1024 * 1024;

/** Maximum encoded video width/height for web outputs. */
export const MAX_VIDEO_WIDTH = 1920;
export const MAX_VIDEO_HEIGHT = 1080;

/** Preview loop duration (seconds). */
export const PREVIEW_DURATION_SEC = 5;

/** Preview max height (px). */
export const PREVIEW_MAX_HEIGHT = 720;

/** Poster max width (px). */
export const POSTER_MAX_WIDTH = 1920;

/** WebP quality for posters (0–100). */
export const POSTER_WEBP_QUALITY = 82;

/** AVIF quality for posters (0–100). */
export const POSTER_AVIF_QUALITY = 65;

/** Full video CRF (lower = higher quality). */
export const FULL_VIDEO_CRF = 23;

/** Preview video CRF. */
export const PREVIEW_VIDEO_CRF = 28;
