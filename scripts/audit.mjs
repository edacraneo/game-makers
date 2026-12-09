import fs from 'fs';
import path from 'path';

const R = (dir) => fs.readdirSync(dir, { recursive: true });
const posts = fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.md'));
const pages = fs.readdirSync('src/content/pages').filter((f) => f.endsWith('.md'));
const all = [...posts.map((f) => 'posts/' + f), ...pages.map((f) => 'pages/' + f)];

const pubFiles = new Set(R('public').map((f) => f.replace(/\\/g, '/')));

const report = { brokenImg: [], brokenFile: [], absLink: [], emptyH: [], h1: [], htmlUnbal: [], noAlt: [], front: {} };

for (const rel of all) {
  const f = 'src/content/' + rel;
  const s = fs.readFileSync(f, 'utf8');
  const fm = s.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const body = s.slice(fm ? fm[0].length : 0);

  for (const m of body.matchAll(/!\[[^\]]*\]\(([^)\s"']+)/g)) {
    const src = m[1];
    if (src.startsWith('/') && !pubFiles.has(src.slice(1))) report.brokenImg.push(rel + ' → ' + src);
  }
  for (const m of body.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    const src = m[1];
    if (src.startsWith('/') && !pubFiles.has(src.slice(1))) report.brokenImg.push(rel + ' → ' + src);
  }
  for (const m of body.matchAll(/\[[^\]]*\]\((\/files\/[^)\s"']+)/g)) {
    if (!pubFiles.has(m[1].slice(1))) report.brokenFile.push(rel + ' → ' + m[1]);
  }
  for (const m of body.matchAll(/<a[^>]+href="(\/[^"]+)"/g)) {
    const src = m[1];
    if (src.startsWith('/files/') && !pubFiles.has(src.slice(1))) report.brokenFile.push(rel + ' → ' + src);
  }
  for (const m of body.matchAll(/https?:\/\/(?:www\.)?game-makers[^\s)"'>]*/g)) {
    report.absLink.push(rel + ' → ' + m[0].slice(0, 90));
  }
  if (/^#{1,6}\s*$/m.test(body)) report.emptyH.push(rel);
  const h1m = body.match(/^# [^#\n].*/m);
  if (h1m) report.h1.push(rel + ' : ' + h1m[0].slice(0, 70));
  for (const tag of ['details', 'table', 'tbody', 'thead', 'tr', 'td', 'figure', 'div']) {
    const open = (body.match(new RegExp('<' + tag + '[\\s>]', 'g')) || []).length;
    const close = (body.match(new RegExp('</' + tag + '>', 'g')) || []).length;
    if (open !== close) report.htmlUnbal.push(rel + ` : <${tag}> ${open}≠${close}`);
  }
  for (const m of body.matchAll(/<img[^>]*>/g)) {
    const alt = m[0].match(/alt="([^"]*)"/);
    if (!alt) report.noAlt.push(rel + ' → ' + m[0].slice(0, 90));
  }
  const needed = ['title', 'slug', 'date', 'excerpt'];
  for (const k of needed) {
    if (fm && !new RegExp('^' + k + ':', 'm').test(fm[1])) (report.front[k] = report.front[k] || []).push(rel);
  }
}

for (const [k, v] of Object.entries(report)) {
  if (k === 'front') {
    for (const [kk, vv] of Object.entries(v)) console.log(`FM sans ${kk}: ${vv.length}`, vv.slice(0, 6));
    continue;
  }
  console.log(`\n=== ${k} (${v.length}) ===`);
  v.slice(0, 30).forEach((x) => console.log(' ', x));
  if (v.length > 30) console.log('  ... +' + (v.length - 30));
}
