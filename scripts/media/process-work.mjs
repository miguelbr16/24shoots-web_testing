import fs from "node:fs";
import path from "node:path";
import { processPhoto } from "./process-photo.mjs";
import { processVideo } from "./process-video.mjs";

function detectMode(slug) {
  const ingestDir = path.join("media", "ingest", slug);
  const mastersDir = path.join("media", "masters", slug);

  const hasVideo =
    ["master.mp4", "master.mov"].some((name) =>
      fs.existsSync(path.join(ingestDir, name)),
    ) ||
    ["master.mp4", "master.mov"].some((name) =>
      fs.existsSync(path.join(mastersDir, name)),
    );

  const hasPhoto =
    fs.existsSync(path.join(ingestDir, "photos")) ||
    ["photo.jpg", "photo.jpeg", "photo.png"].some((name) =>
      fs.existsSync(path.join(ingestDir, name)),
    );

  if (hasVideo) {
    return "video";
  }
  if (hasPhoto) {
    return "photo";
  }

  throw new Error(
    `Could not detect media type for "${slug}". Add a video master or photo under media/ingest/${slug}/`,
  );
}

async function main() {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: npm run media:process -- <slug>");
    process.exit(1);
  }

  const mode = detectMode(slug);
  const result =
    mode === "video" ? await processVideo(slug) : await processPhoto(slug);

  const manifestDir = path.join("media", "manifest");
  fs.mkdirSync(manifestDir, { recursive: true });
  fs.writeFileSync(
    path.join(manifestDir, `${slug}.json`),
    JSON.stringify({ processedAt: new Date().toISOString(), ...result }, null, 2),
  );

  console.log(`Processed "${slug}" (${mode}).`);
  console.log(JSON.stringify(result, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
