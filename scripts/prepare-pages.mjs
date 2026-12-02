import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base = '/dolgovgroup-agro-concept';
const output = 'dist-pages';
const routes = 'fields|products|equipment|eggs|about|contacts|sources|stores';
const localPath = new RegExp(`/(?=(?:assets/|(?:${routes})/|sw\\.js\\b|manifest\\.webmanifest\\b|offline\\.html\\b))`);
const canonical = 'https://real1zator.github.io' + base;

function rewrite(text) {
  return text.replace(
    new RegExp("([\"'`(])" + localPath.source, 'g'),
    (_, prefix) => prefix + base + '/',
  );
}

mkdirSync(output, { recursive: true });
cpSync('dist', output, { recursive: true });
writeFileSync(join(output, '.nojekyll'), '');
for (const item of readdirSync(output, { recursive: true, withFileTypes: true })) {
  if (!item.isFile() || !item.name.endsWith('.html')) continue;
  const file = join(item.parentPath, item.name);
  const html = rewrite(readFileSync(file, 'utf8'))
    .replaceAll('href="/"', `href="${base}/"`)
    .replaceAll('https://dolgovgroup-agro-concept.familiarbow8.chatgpt.site', canonical);
  writeFileSync(file, html);
}
const cssFiles = readdirSync(join(output, 'assets')).filter(name => name.endsWith('.css'));
for (const name of ['site.js', 'cinematic.js', 'ui.js', ...cssFiles]) {
  const file = join(output, 'assets', name);
  let body = rewrite(readFileSync(file, 'utf8'));
  if (name === 'cinematic.js') body = body.replace("scope:'/'", `scope:'${base}/'`);
  writeFileSync(file, body);
}
const manifestFile = join(output, 'manifest.webmanifest');
const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
for (const key of ['id', 'start_url', 'scope']) manifest[key] = base + manifest[key];
for (const item of manifest.icons) item.src = base + item.src;
for (const item of manifest.shortcuts) item.url = base + item.url;
manifest.shortcuts.push({ name: 'Магазины «Наш продукт»', url: base + '/stores/' });
writeFileSync(manifestFile, JSON.stringify(manifest, null, 2));

const workerFile = join(output, 'sw.js');
const worker = rewrite(readFileSync(workerFile, 'utf8'))
  .replace('PRECACHE=["/"', `PRECACHE=["${base}/"`);
writeFileSync(workerFile, worker);
console.log('GitHub Pages build ready in ' + output);
