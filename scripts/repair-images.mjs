// Répare les images écrasées par collisions de noms (casse) lors de la migration.
// Pour chaque référence image du HTML Ghost dont les dimensions déclarées ne
// correspondent ni au fichier du site ni à un redimensionnement proportionnel,
// on retrouve l'original dans content/images/ (backup Ghost, noms *_N) et on le
// copie sous son nom backup ; puis on réécrit les refs du .md.
// Usage : node scripts/repair-images.mjs   (à lancer depuis nouveau-site/)
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('..'); // dossier ghost/
const EXPORT = path.join(ROOT, 'content/data/game-makers.ghost.2022-08-03-08-43-23.json');
const BDIR = path.join(ROOT, 'content/images');
const SITE_IMG = 'public/images';
const POSTS_DIR = 'src/content/posts';

function imgSize(fp) {
  try {
    const b = fs.readFileSync(fp);
    if (b[0] === 0x89 && b[1] === 0x50) return b.readUInt32BE(16) + 'x' + b.readUInt32BE(20);
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1];
        if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc)
          return b.readUInt16BE(i + 7) + 'x' + b.readUInt16BE(i + 5);
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
    if (b[0] === 0x47 && b[1] === 0x49) return b.readUInt16LE(6) + 'x' + b.readUInt16LE(8);
    if (b[0] === 0x42 && b[1] === 0x4d) return b.readInt32LE(18) + 'x' + b.readInt32LE(22);
    return '?';
  } catch { return 'MISSING'; }
}

const d = JSON.parse(fs.readFileSync(EXPORT, 'utf8'));
const posts = d.data ? d.data.posts : d.db?.[0]?.data?.posts;

const backupIndex = {};
for (const y of fs.readdirSync(BDIR)) {
  for (const mo of fs.readdirSync(path.join(BDIR, y))) {
    const dir = path.join(BDIR, y, mo);
    if (!fs.statSync(dir).isDirectory()) continue;
    for (const fn of fs.readdirSync(dir)) {
      backupIndex[(y + '/' + mo + '/' + fn).toLowerCase()] = path.join(dir, fn);
    }
  }
}

const prop = (a, b) => {
  const [aw, ah] = a.split('x').map(Number);
  const [bw, bh] = b.split('x').map(Number);
  return Math.abs(aw / ah - bw / bh) < 0.02;
};

const repairs = {};
for (const p of posts) {
  const html = p.html || '';
  for (const m of html.matchAll(/content\/images\/([^"')]+)"[^>]*width="(\d+)" height="(\d+)"/g)) {
    const rel = m[1];
    const decl = m[2] + 'x' + m[3];
    const actual = imgSize(path.join(SITE_IMG, rel));
    if (actual === decl || prop(decl, actual)) continue;
    const dir = path.dirname(rel);
    const base = path.basename(rel);
    const stemLC = base.toLowerCase().replace(/\.(png|jpe?g|gif)$/, '');
    let found = null;
    for (const k of Object.keys(backupIndex)) {
      if (!k.startsWith(dir.toLowerCase() + '/')) continue;
      const bstem = path.basename(k).replace(/\.(png|jpe?g|gif)$/, '');
      if (bstem !== stemLC && bstem.replace(/[_-]\d+$/, '') !== stemLC) continue;
      if (imgSize(backupIndex[k]) === decl) { found = backupIndex[k]; break; }
    }
    if (!found) {
      const k = rel.toLowerCase();
      if (backupIndex[k] && imgSize(backupIndex[k]) === decl) found = backupIndex[k];
    }
    if (!found) { console.log('UNRESOLVED:', p.slug, rel, decl, actual); continue; }
    (repairs[p.slug] = repairs[p.slug] || []).push({ rel, found, decl });
  }
}

let copied = 0;
const edited = [];
for (const [slug, list] of Object.entries(repairs)) {
  const mdPath = path.join(POSTS_DIR, slug + '.md');
  if (!fs.existsSync(mdPath)) { console.log('NO MD', slug); continue; }
  let md = fs.readFileSync(mdPath, 'utf8');
  let changed = false;
  for (const r of list) {
    const bn = path.basename(r.found);
    const dst = path.join(SITE_IMG, path.dirname(r.rel), bn);
    if (!fs.existsSync(dst)) { fs.copyFileSync(r.found, dst); copied++; }
    const stem = path.basename(r.rel).replace(/\.(png|jpe?g|gif)$/i, '').replace(/\./g, String.raw`\.`);
    const dirRel = path.dirname(r.rel).replace(/^images\//, '').split(path.sep).join('/');
    const re = new RegExp('(/images/' + dirRel + '/)' + stem + String.raw`\.(png|jpe?g|gif)`, 'gi');
    if (re.test(md)) { md = md.replace(re, '$1' + bn); changed = true; }
    else console.log('  ref not in md?', slug, r.rel);
  }
  if (changed) { fs.writeFileSync(mdPath, md); edited.push(slug); }
}
console.log('copied:', copied, '| edited posts:', edited.join(', ') || 'none');
