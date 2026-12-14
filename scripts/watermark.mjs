// Filigrane "game-makers.fr" + optimisation des images du build (dist/images/).
// Resize max 1600px, JPEG q82 mozjpeg, PNG palette, WebP q82.
// Tourne après `astro build` — les sources public/images/ restent intactes.
// Exclusions : bom/ (vignettes composants), GIF (animation), logos, images < 300px.
import sharp from 'sharp';
import { readdirSync, statSync, readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, extname, basename, dirname } from 'node:path';

const ROOT = 'dist/images';
const MIN_W = 300;
const MAX_W = 1600; // redimensionnement max (sans agrandir)
const OPACITY = 0.28;
const TEXT = 'game-makers.fr';
const EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const SKIP_NAME = /logo|favicon|icon/i;
const CONCURRENCY = 8;
// Articles avec watermark: false dans le frontmatter → pas de filigrane (case « watermark » du CMS)
const isExempt = p => p.watermark === false;

// Images des articles exemptés (ni BudDevil ni Frakasss), sauf si partagées avec d'autres contenus
function collectImages(entry) {
  const set = new Set();
  const add = u => { if (u && u.startsWith('/images/')) set.add(decodeURIComponent(u)); };
  add(entry.feature);
  for (const m of (entry.html || '').matchAll(/src="([^"]+)"/g)) add(m[1]);
  return set;
}

const exemptImgs = new Set(), otherImgs = new Set();
try {
  const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
  for (const p of site.posts) {
    if (p.visible === false) continue;
    for (const u of collectImages(p)) (isExempt(p) ? exemptImgs : otherImgs).add(u);
  }
  for (const p of site.pages || []) {
    if (p.visible === false) continue;
    for (const u of collectImages(p)) otherImgs.add(u);
  }
} catch { /* site.json absent → aucune exclusion */ }
const NO_WM = new Set([...exemptImgs].filter(u => !otherImgs.has(u)));

// Pages exemptées : réécrit les images filigranées (partagées) vers des copies intactes /images-nw/
let nwCopies = 0;
try {
  const site = JSON.parse(readFileSync('src/data/site.json', 'utf8'));
  for (const p of site.posts) {
    if (p.visible === false || !isExempt(p)) continue;
    const htmlPath = `dist/projets/${p.slug}/index.html`;
    let html;
    try { html = readFileSync(htmlPath, 'utf8'); } catch { continue; }
    const urls = new Set();
    for (const m of html.matchAll(/(?:https:\/\/game-makers\.fr)?(\/images\/[^"'()\s>]+)/g)) urls.add(m[1]);
    for (const url of urls) {
      if (url.startsWith('/images/bom/') || url.startsWith('/images-nw/') || NO_WM.has(decodeURIComponent(url))) continue;
      const rawRel = url.slice('/images/'.length);
      const rel = decodeURIComponent(rawRel);
      try {
        mkdirSync(dirname(`dist/images-nw/${rel}`), { recursive: true });
        copyFileSync(`public/images/${rel}`, `dist/images-nw/${rel}`);
        html = html.replaceAll(url, `/images-nw/${rawRel}`);
        nwCopies++;
      } catch { /* source absente */ }
    }
    writeFileSync(htmlPath, html);
  }
} catch { /* site.json absent */ }

function* walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) {
      if (f !== 'bom') yield* walk(p);
    } else yield p;
  }
}

async function optimize(p, wm) {
  const img = sharp(readFileSync(p)).rotate();
  const { width: w, height: h } = await img.metadata();
  if (!w || !h || w < MIN_W) return 'skip';
  const pipe = img.resize({ width: MAX_W, withoutEnlargement: true });
  if (wm) {
    const tw = Math.min(w, MAX_W);          // taille finale après redimensionnement
    const th = Math.round(h * tw / w);
    const fs = Math.round(tw * 0.03);
    const pad = Math.max(16, fs);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${tw}" height="${th}"><text x="${tw - pad}" y="${th - pad}" text-anchor="end" font-family="Consolas, monospace" font-size="${fs}" font-weight="bold" fill="rgba(255,255,255,${OPACITY})" stroke="rgba(0,0,0,${(OPACITY * 0.5).toFixed(2)})" stroke-width="1">${TEXT}</text></svg>`;
    pipe.composite([{ input: Buffer.from(svg) }]);
  }
  const ext = extname(p).toLowerCase();
  const buf = ext === '.png'
    ? await pipe.png({ compressionLevel: 9, palette: true, colors: 128 }).toBuffer()
    : ext === '.webp'
      ? await pipe.webp({ quality: 80 }).toBuffer()
      : await pipe.jpeg({ quality: 80, mozjpeg: true }).toBuffer();
  writeFileSync(p, buf);
  return 'done';
}

const urlOf = p => '/' + p.slice(ROOT.length - 'images'.length).replaceAll('\\', '/');
const jobs = [
  // /images/ : filigranées sauf exemptées (optimisées sans filigrane)
  ...[...walk(ROOT)].map(p => ({
    p,
    wm: !NO_WM.has(decodeURIComponent(urlOf(p))),
  })),
  // /images-nw/ : copies intactes des pages exemptes → optimisation seule
  ...(() => { try { return [...walk('dist/images-nw')].map(p => ({ p, wm: false })); } catch { return []; } })(),
].filter(({ p }) => {
  const ext = extname(p).toLowerCase();
  return EXTS.has(ext) && !SKIP_NAME.test(basename(p));
});

let done = 0, nwDone = 0, skipped = 0, failed = 0;
for (let i = 0; i < jobs.length; i += CONCURRENCY) {
  await Promise.all(jobs.slice(i, i + CONCURRENCY).map(async ({ p, wm }) => {
    try {
      const r = await optimize(p, wm);
      if (r !== 'done') skipped++;
      else wm ? done++ : nwDone++;
    } catch (e) {
      failed++;
      console.error(`FAIL ${p}: ${e.message}`);
    }
  }));
}
console.log(`watermark: ${done} filigranées+optimisées, ${nwDone} optimisées seules (${NO_WM.size} exemptes + copies /images-nw/), ${skipped} ignorées (<${MIN_W}px), ${nwCopies} copies /images-nw/, ${failed} erreurs`);
