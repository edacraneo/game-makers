// Filigrane "game-makers.fr" gravé dans les images du build (dist/images/).
// Tourne après `astro build` — les sources public/images/ restent intactes.
// Exclusions : bom/ (vignettes composants), GIF (animation), logos, images < 300px.
import sharp from 'sharp';
import { readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { join, extname, basename } from 'node:path';

const ROOT = 'dist/images';
const MIN_W = 300;
const OPACITY = 0.28;
const TEXT = 'game-makers.fr';
const EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const SKIP_NAME = /logo|favicon|icon/i;
const CONCURRENCY = 8;

function* walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) {
      if (f !== 'bom') yield* walk(p);
    } else yield p;
  }
}

async function watermark(p) {
  const img = sharp(readFileSync(p)).rotate();
  const { width: w, height: h } = await img.metadata();
  if (!w || !h || w < MIN_W) return 'skip';
  const fs = Math.round(w * 0.03);
  const pad = Math.max(16, fs);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><text x="${w - pad}" y="${h - pad}" text-anchor="end" font-family="Consolas, monospace" font-size="${fs}" font-weight="bold" fill="rgba(255,255,255,${OPACITY})" stroke="rgba(0,0,0,${(OPACITY * 0.5).toFixed(2)})" stroke-width="1">${TEXT}</text></svg>`;
  const ext = extname(p).toLowerCase();
  const pipe = img.composite([{ input: Buffer.from(svg) }]);
  const buf = ext === '.png'
    ? await pipe.png({ compressionLevel: 9 }).toBuffer()
    : ext === '.webp'
      ? await pipe.webp({ quality: 90 }).toBuffer()
      : await pipe.jpeg({ quality: 90 }).toBuffer();
  writeFileSync(p, buf);
  return 'done';
}

const files = [...walk(ROOT)].filter(p => {
  const ext = extname(p).toLowerCase();
  return EXTS.has(ext) && !SKIP_NAME.test(basename(p));
});

let done = 0, skipped = 0, failed = 0;
for (let i = 0; i < files.length; i += CONCURRENCY) {
  await Promise.all(files.slice(i, i + CONCURRENCY).map(async p => {
    try {
      const r = await watermark(p);
      r === 'done' ? done++ : skipped++;
    } catch (e) {
      failed++;
      console.error(`FAIL ${p}: ${e.message}`);
    }
  }));
}
console.log(`watermark: ${done} traitées, ${skipped} ignorées (<${MIN_W}px), ${failed} erreurs`);
