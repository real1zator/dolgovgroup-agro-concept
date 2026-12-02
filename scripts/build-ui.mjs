import {build} from 'esbuild';
import {spawnSync} from 'node:child_process';
import {readFileSync,writeFileSync,readdirSync,cpSync} from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
await build({entryPoints:['src/site-ui.tsx'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:'dist/assets/ui.js',jsx:'automatic',tsconfig:'tsconfig.json'});
const css=spawnSync(process.execPath,['node_modules/@tailwindcss/cli/dist/index.mjs','-i','src/ui.css','-o','dist/assets/ui.css','--minify'],{stdio:'inherit'});if(css.status)process.exit(css.status);
writeFileSync('dist/assets/production-gallery.css',readFileSync('src/production-gallery.css'));
await build({entryPoints:['src/stores.js'],bundle:true,minify:true,format:'esm',target:'es2022',outfile:'dist/assets/stores.js'});
writeFileSync('dist/assets/stores.css',readFileSync('node_modules/leaflet.markercluster/dist/MarkerCluster.css','utf8')+'\n'+readFileSync('src/stores.css','utf8'));
cpSync('node_modules/leaflet.markercluster/MIT-LICENCE.txt','dist/assets/leaflet-markercluster-LICENSE.txt');
writeFileSync('dist/assets/leaflet.css',readFileSync('node_modules/leaflet/dist/leaflet.css','utf8').replaceAll('url(images/','url(leaflet-'));
for (const name of ['layers.png','layers-2x.png','marker-icon.png','marker-icon-2x.png','marker-shadow.png']) cpSync('node_modules/leaflet/dist/images/'+name,'dist/assets/leaflet-'+name);
cpSync('node_modules/leaflet/LICENSE','dist/assets/leaflet-LICENSE.txt');
const files=readdirSync('dist/assets').filter(f=>!f.endsWith('.map')).map(f=>'/assets/'+f);
// Old installed workers may still control a visitor's tab during an update.
// Content-hashed URLs keep new HTML from reusing an older JS/CSS response.
const versioned=files.filter(f=>/\.(css|js)$/.test(f)).map(f=>f+'?v='+createHash('sha256').update(readFileSync(path.join('dist',f))).digest('hex').slice(0,12));
const pages=['/','/fields/','/products/','/equipment/','/eggs/','/about/','/contacts/','/stores/','/sources/','/offline.html','/404.html'];
for(const route of pages){const file=path.join('dist',route.endsWith('/')?route+'index.html':route);let html=readFileSync(file,'utf8');for(const asset of versioned){const original=asset.split('?')[0];html=html.replaceAll('"'+original+'"','"'+asset+'"');}writeFileSync(file,html);}
const precache=[...pages.filter(f=>f!=='/404.html'),'/manifest.webmanifest',...files,...versioned];
const version=createHash('sha256');for(const f of precache){const clean=f.split('?')[0];version.update(readFileSync(path.join('dist',clean.endsWith('/')?clean+'index.html':clean)));}
const workerSource=readFileSync('src/service-worker.js','utf8');
const key='dolgov-cinematic-'+version.update(workerSource).digest('hex').slice(0,12);
writeFileSync('dist/sw.js',`const CACHE=${JSON.stringify(key)};\nconst PRECACHE=${JSON.stringify(precache)};\n`+workerSource);
console.log(`Built shadcn UI and PWA: ${precache.length} offline resources, ${key}`);
