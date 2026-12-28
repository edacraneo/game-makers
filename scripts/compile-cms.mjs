// Compile les fichiers Markdown (Decap CMS) vers src/data/site.json
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';
import { marked } from 'marked';
import sharp from 'sharp';

marked.use({ gfm: true, breaks: true });

// Transforme le Markdown édité dans le CMS en HTML avec les classes du site.
// - paragraphe = 1 image            -> <figure class="gm-figure">
// - paragraphe = N images (et <br>) -> <figure class="gm-gallery"> (1 rangée par ligne)
// - <figcaption> accolée            -> repliée dans la figure
function mdToHtml(body) {
  let html = marked.parse(body);
  html = html.replace(
    /<p>((?:<img[^>]*>|<br\s*\/?>|<figcaption>[\s\S]*?<\/figcaption>|\s)+)<\/p>/g,
    (m, inner) => {
      const cap = inner.match(/<figcaption>([\s\S]*?)<\/figcaption>/)?.[1];
      const rows = inner
        .replace(/<figcaption>[\s\S]*?<\/figcaption>/g, '')
        .split(/<br\s*\/?>/)
        .map((r) => r.match(/<img[^>]*>/g) || [])
        .filter((r) => r.length);
      if (!rows.length) return m;
      const figcap = cap ? `<figcaption>${cap}</figcaption>` : '';
      if (rows.length === 1 && rows[0].length === 1)
        return `<figure class="gm-figure">${rows[0][0]}${figcap}</figure>`;
      const rowsHtml = rows
        .map((r) => `<div >${r.map((im) => `<div >${im}</div>`).join('')}</div>`)
        .join('');
      return `<figure class="gm-gallery "><div >${rowsHtml}</div>${figcap}</figure>`;
    }
  );
  // figcaption orpheline juste après une figure -> repliée dedans
  html = html.replace(/<\/figure>\s*<figcaption>([\s\S]*?)<\/figcaption>/g, '<figcaption>$1</figcaption></figure>');
  html = html.replace(/<img(?![^>]*loading)/g, '<img loading="lazy" decoding="async" ');
  return html;
}

const renderBody = (body) => (body || '').trimStart().startsWith('<') ? body : mdToHtml(body || '');

const SITE = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT_DIR = join(SITE, 'src', 'content');

const TAG_NAMES = {
  'BARTOPS': 'BARTOPS',
  'CONSOLES': 'CONSOLES',
  'TECH MULTIMÉDIA': 'TECH & MULTIMÉDIA',
  'CIRCUITS IMPRIMÉS': 'CIRCUITS IMPRIMÉS',
  'BORNES': 'BORNES',
  'JEUX': 'JEUX',
  'PROJETS': 'PROJETS',
};

function readDir(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isFile() && d.name.endsWith('.md'))
    .map((d) => {
      const filePath = join(dir, d.name);
      const content = readFileSync(filePath, 'utf8');
      const parts = content.split(/^---\s*$/m);
      if (parts.length < 3) return null;
      const front = YAML.parse(parts[1]) || {};
      const body = parts.slice(2).join('---').trim();
      const mtime = statSync(filePath).mtime;
      return { ...front, body, slug: front.slug || d.name.replace('.md', ''), mtime };
    })
    .filter(Boolean);
}

function isoDate(d) {
  if (!d) return null;
  const dt = d instanceof Date ? d : new Date(d);
  return isNaN(dt) ? String(d) : dt.toISOString().slice(0, 10);
}

// Date du jour au format ISO (YYYY-MM-DD)
const today = new Date().toISOString().slice(0, 10);

const posts = readDir(join(CONTENT_DIR, 'posts'))
  .map((p) => {
    const date = isoDate(p.date);
    // Si pas de date updated explicite dans le frontmatter, on utilise la date de modification du fichier
    // Si updated existe déjà dans le frontmatter, on la conserve (permet de garder une date fixe si besoin)
    let updated = p.updated ? isoDate(p.updated) : null;
    if (!updated && p.mtime) {
      updated = p.mtime.toISOString().slice(0, 10);
    }
    if (!updated) updated = today;
    return {
      slug: p.slug,
      title: p.title,
      kind: 'post',
      date,
      updated,
      tags: (Array.isArray(p.tags) ? p.tags : []).map((s) => ({
        name: TAG_NAMES[s] || String(s),
        slug: String(s),
      })),
      authors: Array.isArray(p.authors) && p.authors.length ? p.authors : ['Game Makers'],
      feature: p.feature || null,
      excerpt: p.excerpt || '',
      featured: p.featured === true,
      visible: p.visible !== false,
      license: p.license === true,
      watermark: p.watermark !== false,
      support: p.support === true,
      html: renderBody(p.body),
    };
  })
  .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

const pages = readDir(join(CONTENT_DIR, 'pages')).map((p) => ({
  slug: p.slug,
  title: p.title,
  kind: 'page',
  date: isoDate(p.date),
  updated: p.updated ? isoDate(p.updated) : (p.mtime ? p.mtime.toISOString().slice(0, 10) : today),
  tags: [],
  authors: ['Game Makers'],
  feature: null,
  excerpt: p.excerpt || '',
  featured: false,
  html: renderBody(p.body),
}));

const site = {
  meta: { title: 'Game Makers', description: 'Concepts et Impression 3D' },
  tags: Object.entries(TAG_NAMES).map(([slug, name]) => ({ name, slug })),
  posts,
  pages,
};

// Post-traitement des <img> du corps : alt de secours + dimensions réelles (CLS)
const entries = [...posts, ...pages];
const srcSet = new Set();
for (const e of entries)
  for (const m of e.html.matchAll(/<img[^>]*src="(\/images[^"]*)"/g))
    srcSet.add(decodeURIComponent(m[1]));

const dims = new Map();
await Promise.all([...srcSet].map(async (src) => {
  const fsPath = src.startsWith('/images-nw/') ? src.replace('/images-nw/', '/images/') : src;
  try {
    const meta = await sharp(readFileSync(join(SITE, 'public', fsPath))).metadata();
    if (meta.width && meta.height) dims.set(src, [meta.width, meta.height]);
  } catch { /* fichier absent ou illisible */ }
}));

for (const e of entries) {
  const altText = `Photo : ${(e.title || 'Game Makers').replaceAll('"', "'")}`;
  e.html = e.html.replace(/<img([^>]*?)src="(\/images[^"]*)"([^>]*?)>/g, (tag, _a, src, _b) => {
    let t = tag;
    const key = decodeURIComponent(src);
    const d = dims.get(key) ?? dims.get(key.replace('/images-nw/', '/images/'));
    if (d && !/\bwidth=/.test(t)) t = t.replace('<img', `<img width="${d[0]}" height="${d[1]}"`);
    if (t.includes('alt=""')) t = t.replace('alt=""', `alt="${altText}"`);
    else if (!/\balt=/.test(t)) t = t.replace('<img', `<img alt="${altText}"`);
    return t;
  });
}

writeFileSync(join(SITE, 'src', 'data', 'site.json'), JSON.stringify(site, null, 2), 'utf8');

// Sitemap : routes statiques + articles visibles
const BASE = 'https://game-makers.fr';
const staticRoutes = ['', 'projets/', 'a-propos/', 'contact/', 'partenaires/', 'montage-global-borne-outrun/', 'mentions-legales/'];
const urls = [
  ...staticRoutes.map((r) => `${BASE}/${r}`),
  ...posts.filter((p) => p.visible !== false).map((p) => `${BASE}/projets/${p.slug}/`),
];
writeFileSync(
  join(SITE, 'public', 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`,
  'utf8',
);

console.log(`Compilation CMS : ${posts.length} posts, ${pages.length} pages`);
