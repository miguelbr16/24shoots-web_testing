import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import {
  POSTER_AVIF_QUALITY,
  POSTER_MAX_WIDTH,
  POSTER_WEBP_QUALITY,
} from "./lib/constants.mjs";
import { posterDir } from "./lib/paths.mjs";

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function findPhotoInput(slug, input) {
  if (input) {
    return input;
  }

  const ingestDir = path.join("media", "ingest", slug, "photos");
  if (fs.existsSync(ingestDir)) {
    const files = fs
      .readdirSync(ingestDir)
      .filter((file) => /\.(jpe?g|png|webp|tif|tiff)$/i.test(file))
      .sort();

    if (files.length > 0) {
      return path.join(ingestDir, files[0]);
    }
  }

  const directCandidates = [
    path.join("media", "ingest", slug, "photo.jpg"),
    path.join("media", "ingest", slug, "photo.jpeg"),
    path.join("media", "ingest", slug, "photo.png"),
  ];

  for (const candidate of directCandidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    `No photo found for "${slug}". Place an image in media/ingest/${slug}/photos/ or pass --input.`,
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

export async function processPhoto(slug, options = {}) {
  const inputPath = findPhotoInput(slug, options.input);
  const outputDir = posterDir(slug);
  ensureDir(outputDir);

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const width = metadata.width ?? 0;
  const height = metadata.height ?? 0;
  const ratio = options.ratio ?? inferRatio(width, height);

  const resized = image.resize({
    width: Math.min(POSTER_MAX_WIDTH, width || POSTER_MAX_WIDTH),
    withoutEnlargement: true,
  });

  const posterWebpPath = path.join(outputDir, "poster.webp");
  const posterAvifPath = path.join(outputDir, "poster.avif");

  await resized.clone().webp({ quality: POSTER_WEBP_QUALITY }).toFile(posterWebpPath);
  await resized.clone().avif({ quality: POSTER_AVIF_QUALITY }).toFile(posterAvifPath);

  const outputMeta = await sharp(posterWebpPath).metadata();

  return {
    slug,
    ratio,
    source: inputPath,
    outputs: {
      posterWebp: posterWebpPath,
      posterAvif: posterAvifPath,
    },
    width: outputMeta.width ?? width,
    height: outputMeta.height ?? height,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/media/process-photo.mjs <slug>");
    process.exit(1);
  }

  processPhoto(slug)
    .then((result) => {
      console.log(JSON.stringify(result, null, 2));
    })
    .catch((error) => {
      console.error(error.message);
      process.exit(1);
    });
}
