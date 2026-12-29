/**
 * One-off asset pipeline used during the TanStack Start -> Next.js conversion.
 *
 * Reads the ORIGINAL project's src/assets (read-only), resizes / re-encodes
 * oversized raster images to WebP, copies the testimonial videos untouched,
 * and writes:
 *   - public/assets/**        optimised images + videos (URL-safe names)
 *   - public/og/*.jpg         1200x630 social preview cards
 *   - src/lib/finish-images.ts  manifest replacing Vite's import.meta.glob
 *
 * Usage: node scripts/optimize-assets.mjs [path-to-source-assets]
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const SRC = process.argv[2] ?? "C:/Users/hp/Downloads/limecoats/lov-limecoats-v2/src/assets";
const OUT = path.join(projectRoot, "public", "assets");
const OG_OUT = path.join(projectRoot, "public", "og");

// ---------------------------------------------------------------------------
// Source -> output maps
// ---------------------------------------------------------------------------

/** Top-level images, keyed by source filename. */
const topLevel = {
  "about_us_1.png": { out: "about-us-1.webp", maxW: 2400, q: 82 },
  "about_us_2.png": { out: "about-us-2.webp", maxW: 1672, q: 82 },
  "about-niche-wall.jpg": { out: "about-niche-wall.webp", maxW: 1104, q: 84 },
  "cta-footer.webp": { out: "cta-footer.webp", maxW: 1344, q: 82 },
  "hero image.webp": { out: "hero.webp", maxW: 1344, q: 84 },
  "hero-lime-room.jpg": { out: "hero-lime-room.webp", maxW: 1792, q: 82 },
  "silver-silk.jpg": { out: "silver-silk.webp", maxW: 2400, q: 80 },
  "pearl-silk.jpg": { out: "pearl-silk.webp", maxW: 1200, q: 80 },
  "finish-colour-wash.jpg": { out: "finish-colour-wash.webp", maxW: 1200, q: 80 },
  "finish-concrete.jpg": { out: "finish-concrete.webp", maxW: 1200, q: 80 },
  "finish-drag.jpg": { out: "finish-drag.webp", maxW: 1200, q: 80 },
  "finish-flooring.jpg": { out: "finish-flooring.webp", maxW: 1200, q: 80 },
  "finish-metallic.jpg": { out: "finish-metallic.webp", maxW: 1200, q: 80 },
  "finish-pearl-silk.jpg": { out: "finish-pearl-silk.webp", maxW: 1200, q: 80 },
  "finish-pitted.jpg": { out: "finish-pitted.webp", maxW: 1200, q: 80 },
  "finish-stone.jpg": { out: "finish-stone.webp", maxW: 1200, q: 80 },
  "finish-stucco.jpg": { out: "finish-stucco.webp", maxW: 1200, q: 80 },
  "finish-terrazzo.jpg": { out: "finish-terrazzo.webp", maxW: 1200, q: 80 },
  "finish-travertine.jpg": { out: "finish-travertine.webp", maxW: 1200, q: 80 },
  "finish-venetian.jpg": { out: "finish-venetian.webp", maxW: 1200, q: 80 },
};

/** PNGs kept as PNG (alpha masks / logo mark). */
const topLevelPng = {
  "limecoats-mark.png": "limecoats-mark.png",
  "project-lines.png": "project-lines.png",
};

/** 6 generic project shots (imported in the original site-content.ts, unused on pages). */
const genericProjects = Object.fromEntries(
  [1, 2, 3, 4, 5, 6].map((n) => [`projects/project-${n}.jpg`, `projects/project-${n}.webp`]),
);

/** Clients' galleries. Order matches the imports in the original site-content.ts. */
const projectFolders = {
  "projects/royal_opera": {
    slug: "royal-opera",
    files: [
      "01 39.jpg",
      "02 30.jpg",
      "03 34.jpg",
      "04 25.jpg",
      "05 20.jpg",
      "06 8.jpg",
      "07 2.jpg",
      "08 1.jpg",
    ],
  },
  "projects/akshar": {
    slug: "akshar",
    files: [
      "01 10 2.jpg",
      "03 11 1.jpg",
      "vlcsnap-2026-08-12-17h30m17s412.png",
      "vlcsnap-2026-08-12-17h33m40s132.png",
    ],
  },
  "projects/Amit Banka": {
    slug: "amit-banka",
    files: [
      "1.jpg",
      "2.jpg",
      "3.jpg",
      "4.jpg",
      "5.jpg",
      "6.jpg",
      "7.jpg",
      "8.jpg",
      "9.jpg",
      "thumbnail.jpg",
    ],
  },
  "projects/DB Woods": {
    slug: "db-woods",
    files: ["1.jpg", "2.jpg", "7.jpg", "8.jpg", "9.jpg"],
  },
  "projects/dosti-elite": {
    slug: "dosti-elite",
    files: [
      "05 5.jpg",
      "Elegant Beige Dining Room with Archways.png",
      "Minimalist Sage Green Living Room.png",
      "Elegant Beige Dining Room with Archways (1).png",
      "Minimalist Sage Green Living Room (1).png",
      "Textured Archway with Pendant Lamp and Sofa.png",
      "Warm Minimalist Living Room with Arched Details.png",
    ],
  },
  "projects/eco-tower-goregaon": {
    slug: "eco-tower-goregaon",
    files: ["01 52.jpg", "02 40.jpg", "03 43.jpg", "04 33.jpg", "05 28.jpg"],
  },
  "projects/hanish-jani": {
    slug: "hanish-jani",
    files: [
      "01-01 2 (2).jpg",
      "02-01 4 (1) 1.jpg",
      "03-01 2 (1) 1.jpg",
      "04-01 6.jpg",
      "05-01 2 (1).jpg",
    ],
  },
  "projects/Richa Sharma": {
    slug: "richa-sharma",
    files: [
      "1.jpg",
      "2.jpg",
      "4.jpg",
      "5.jpg",
      "7.jpg",
      "8.jpg",
      "9.jpg",
      "thumbnail.jpg",
      // Present in the original folder but not referenced by site-content.ts.
      "11.jpg",
      "13.jpg",
    ],
  },
  "projects/siddesh-flooring": {
    slug: "siddesh-flooring",
    files: [
      "01 4.jpg",
      "02 3.jpg",
      "03 4.jpg",
      "02 1 2.png",
      "03 1 2.png",
      "04 1 2.png",
      "04 4 (1).jpg",
      "04 4.jpg",
    ],
  },
  "projects/the90s_kala_ghoda": {
    slug: "the90s-kala-ghoda",
    files: [
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (1).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (2).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (3).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (4).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (5).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (6).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM (7).jpeg",
      "WhatsApp Image 2026-10-26 at 2.34.45 PM.jpeg",
    ],
  },
  "projects/the_manochas": {
    slug: "the-manochas",
    files: ["01 51.jpg", "03 42.jpg", "04 32.jpg", "vlcsnap-2026-08-22-14h07m26s560.png"],
  },
};

/** Team portraits (placeholder portraits for "The people"), in site-content order. */
const artisanFiles = [
  "company-employees/Gemini_Generated_Image_2f44929968271340.png",
  "company-employees/Gemini_Generated_Image_2f44929968271340 (1).png",
  "company-employees/Gemini_Generated_Image_2f44929968271340 (2).png",
  "company-employees/Gemini_Generated_Image_2f44929968271340 (3).png",
];

/** Reel covers: file stem (lowercased) -> output name. */
const reelFiles = [
  "DhPPHMkBFdk.jpg",
  "DgxLoU7go-m.jpg",
  "Dgt186muQKM.jpg",
  "Dght99VhI3H.jpg",
  "DgcnEBiMvIy.jpg",
  "DgXdEpBMNao.jpg",
  "DgSQhDFzxDF.jpg",
  "DgH1sRLsEAd.jpg",
  "DgAe2T2sYzF.jpg",
  "Df6TF1dBXtO.jpg",
];

/** Testimonial videos (copied 1:1, renamed to URL-safe slugs). */
const videoFiles = {
  "Akshar Juhu.mp4": "akshar-juhu.mp4",
  "Amit Banka -Raheja Classique.mp4": "amit-banka-raheja-classique.mp4",
  "Capacite Infraprojects ltd Chembur.mp4": "capacite-infraprojects-chembur.mp4",
  "Chaudhary Garments.mp4": "chaudhary-garments.mp4",
  "DB Woods - Goregaon.mp4": "db-woods-goregaon.mp4",
  "Dosti Elite - Sion.mp4": "dosti-elite-sion.mp4",
  "ECO Tower - Goregaon.mp4": "eco-tower-goregaon.mp4",
  "Hanish Jani - Sejal Tower.mp4": "hanish-jani-sejal-tower.mp4",
  "Richa Sharma.mp4": "richa-sharma.mp4",
  "Siddhesh Pandey - Veera Desai.mp4": "siddhesh-pandey-veera-desai.mp4",
  "The 90s Project - Kala Ghoda.mp4": "the-90s-project-kala-ghoda.mp4",
  "The Manochas - Malad West.mp4": "the-manochas-malad-west.mp4",
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const nf = new Intl.NumberFormat("en", { useGrouping: true });
let inBytes = 0;
let outBytes = 0;
const report = [];

function ensureDir(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
}

async function toWebp(srcRel, outRel, { maxW, maxH = maxW, q = 80 }) {
  const src = path.join(SRC, srcRel);
  const out = path.join(OUT, outRel);
  ensureDir(out);
  const before = fs.statSync(src).size;
  const meta = await sharp(src).metadata();
  let pipe = sharp(src, { failOn: "none" }).rotate();
  if ((meta.width ?? 0) > maxW || (meta.height ?? 0) > maxH) {
    pipe = pipe.resize({ width: maxW, height: maxH, fit: "inside", withoutEnlargement: true });
  }
  await pipe.webp({ quality: q, effort: 4, smartSubsample: true }).toFile(out);
  const after = fs.statSync(out).size;
  inBytes += before;
  outBytes += after;
  report.push([outRel, before, after]);
  return out;
}

async function toPng(srcRel, outRel) {
  const src = path.join(SRC, srcRel);
  const out = path.join(OUT, outRel);
  ensureDir(out);
  const before = fs.statSync(src).size;
  await sharp(src, { failOn: "none" })
    .png({ compressionLevel: 9, palette: true, quality: 92, effort: 10 })
    .toFile(out);
  const after = fs.statSync(out).size;
  inBytes += before;
  outBytes += after;
  report.push([outRel, before, after]);
}

async function makeOg(srcRel, outName, { position = "centre" } = {}) {
  const src = path.join(SRC, srcRel);
  const out = path.join(OG_OUT, outName);
  ensureDir(out);
  await sharp(src, { failOn: "none" })
    .rotate()
    .resize({ width: 1200, height: 630, fit: "cover", position })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(out);
  const after = fs.statSync(out).size;
  outBytes += after;
  report.push([`og/${outName}`, 0, after]);
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

async function main() {
  if (!fs.existsSync(SRC)) throw new Error(`Source assets not found: ${SRC}`);
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.rmSync(OG_OUT, { recursive: true, force: true });

  // 1. Top-level images
  for (const [srcRel, cfg] of Object.entries(topLevel)) {
    await toWebp(srcRel, cfg.out, cfg);
  }
  for (const [srcRel, outRel] of Object.entries(topLevelPng)) {
    await toPng(srcRel, outRel);
  }

  // 2. Generic project shots
  for (const [srcRel, outRel] of Object.entries(genericProjects)) {
    await toWebp(srcRel, outRel, { maxW: 1800, q: 80 });
  }

  // 3. Client galleries
  for (const [dir, { slug, files }] of Object.entries(projectFolders)) {
    let n = 0;
    for (const file of files) {
      n += 1;
      await toWebp(`${dir}/${file}`, `projects/${slug}/${String(n).padStart(2, "0")}.webp`, {
        maxW: 1800,
        q: 80,
      });
    }
  }

  // 4. Reel covers
  for (const file of reelFiles) {
    await toWebp(
      `reels-limecoats/${file}`,
      `reels/${file.replace(/\.jpg$/i, ".webp").toLowerCase()}`,
      {
        maxW: 640,
        q: 78,
      },
    );
  }

  // 4b. Team portraits (3:4, kept at their native 864x1152)
  let artisanN = 0;
  for (const file of artisanFiles) {
    artisanN += 1;
    await toWebp(file, `artisans/${String(artisanN).padStart(2, "0")}.webp`, {
      maxW: 864,
      maxH: 1152,
      q: 80,
    });
  }

  // 5. Finishes textures: group by folder, natural-sort filenames, emit 01.webp...
  const texturesRoot = path.join(SRC, "textures");
  const finishManifest = {};
  const folderNames = fs.readdirSync(texturesRoot).sort();
  for (const folder of folderNames) {
    const dir = path.join(texturesRoot, folder);
    if (!fs.statSync(dir).isDirectory()) continue;
    const files = fs
      .readdirSync(dir)
      .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    const urls = [];
    let n = 0;
    for (const file of files) {
      n += 1;
      const name = `${String(n).padStart(2, "0")}.webp`;
      await toWebp(`textures/${folder}/${file}`, `textures/${folder}/${name}`, {
        maxW: 1400,
        q: 80,
      });
      urls.push(`/assets/textures/${folder}/${name}`);
    }
    finishManifest[folder] = urls;
  }

  // 6. Testimonial videos: byte-for-byte copy
  for (const [file, outName] of Object.entries(videoFiles)) {
    const src = path.join(SRC, "TestimonialVideos", file);
    const out = path.join(OUT, "videos", outName);
    ensureDir(out);
    fs.copyFileSync(src, out);
    const size = fs.statSync(src).size;
    inBytes += size;
    outBytes += size;
    report.push([`videos/${outName}`, size, size]);
  }

  // 7. Social preview cards (1200x630) built from the site's own artwork
  await makeOg("hero image.webp", "home.jpg");
  await makeOg("about-niche-wall.jpg", "projects.jpg");
  await makeOg("about_us_1.png", "about.jpg", { position: "centre" });

  // 8. Finish images manifest (replaces import.meta.glob)
  const manifest = `// AUTO-GENERATED by scripts/optimize-assets.mjs. Do not edit by hand.
// Folder name -> ordered list of texture image URLs (public paths).
// Replaces the Vite-only \`import.meta.glob("@/assets/textures/*/*")\` lookup.
export const finishImages: Record<string, string[]> = ${JSON.stringify(finishManifest, null, 2)};
`;
  fs.mkdirSync(path.join(projectRoot, "src", "lib"), { recursive: true });
  fs.writeFileSync(path.join(projectRoot, "src", "lib", "finish-images.ts"), manifest);

  // 9. Report
  report.sort((a, b) => b[1] - b[2]);
  console.log("\nLargest source images and their optimised versions:");
  for (const [name, before, after] of report.slice(0, 18)) {
    console.log(
      `  ${name.padEnd(46)} ${nf.format(Math.round(before / 1024)).padStart(7)} KB -> ${nf.format(Math.round(after / 1024)).padStart(6)} KB`,
    );
  }
  console.log(
    `\nTotal processed: ${report.length} files; images+videos input ${(inBytes / 1048576).toFixed(1)} MB -> output ${(outBytes / 1048576).toFixed(1)} MB`,
  );
  console.log(`Finish folders: ${Object.keys(finishManifest).join(", ")}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
