import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const root = 'dist/black-talon';
const paths = Object.keys(JSON.parse(await readFile(join(root, 'prerendered-routes.json'), 'utf8')).routes);
assert.equal(paths.length, 24);
const titles = new Set(), descriptions = new Set(), canonicals = new Set();
for (const path of paths) {
  const html = await readFile(join(root, 'browser', path, 'index.html'), 'utf8');
  const one = regex => { const all = [...html.matchAll(regex)]; assert.equal(all.length, 1, path); return all[0][1]; };
  const title = one(/<title>(.*?)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]+)"/g);
  const canonical = one(/<link rel="canonical" href="([^"]+)"/g);
  assert.equal(canonical, `https://blacktalon.socamaru.site${path}`);
  if (path === '/') assert.equal(title, 'Black Talon [URSS] | Clan de PokeMMO');
  titles.add(title); descriptions.add(description); canonicals.add(canonical);
  if (['/actividades/misiones','/actividades/sorteos','/actividades/red-wings-academy','/actividades/eventos-semanales','/recuerdos'].includes(path)) {
    assert.match(html, /class="cinema-page cinema-active"/);
    assert.match(html, /<h1[^>]*>/);
  }
}
assert.equal(titles.size, paths.length); assert.equal(descriptions.size, paths.length); assert.equal(canonicals.size, paths.length);
const sitemap = await readFile(join(root, 'browser', 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(new Set(urls), canonicals); assert.equal(urls.length, paths.length);
assert.ok(!sitemap.includes('index.csr.html'));
console.log(`Verified ${paths.length} prerendered routes, unique metadata and matching sitemap; five cinematic bodies present.`);
