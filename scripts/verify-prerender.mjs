import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { assertPrerenderCoverage, expectedPrerenderPaths } from './expected-prerender-paths.mjs';
import { prerenderPaths } from './prerender-paths.mjs';

const root = process.argv[2] ?? 'dist/black-talon';
const paths = await prerenderPaths(root);
assertPrerenderCoverage(await expectedPrerenderPaths(), paths);
const titles = new Set(), descriptions = new Set(), canonicals = new Set();
let internalLinks = 0;
for (const path of paths) {
  const html = await readFile(join(root, 'browser', path, 'index.html'), 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    throw new Error(`Falta el HTML prerenderizado de ${path}`, { cause: error });
  });
  const one = regex => { const all = [...html.matchAll(regex)]; assert.equal(all.length, 1, path); return all[0][1]; };
  const title = one(/<title>(.*?)<\/title>/g);
  const description = one(/<meta name="description" content="([^"]+)"/g);
  const canonical = one(/<link rel="canonical" href="([^"]+)"/g);
  assert.equal(canonical, `https://blacktalon.socamaru.site${path}${path === '/' ? '' : '/'}`);
  const document = new JSDOM(html).window.document;
  for (const link of document.querySelectorAll('a[href]')) {
    const href = link.getAttribute('href');
    const url = new URL(href, canonical);
    if (url.origin !== 'https://blacktalon.socamaru.site') continue;
    if (paths.some(route => route === url.pathname.replace(/\/$/, '') || (route === '/' && url.pathname === '/'))) {
      internalLinks++;
      assert.ok(url.pathname.endsWith('/'), `${path}: internal href ${href} lacks trailing slash`);
    }
  }
  const expected = { 'og:title': document.title, 'og:description': document.querySelector('meta[name="description"]').content, 'og:url': canonical, 'og:type': 'website', 'og:image': 'https://blacktalon.socamaru.site/social-home.jpg', 'og:image:type': 'image/jpeg', 'og:image:width': '1200', 'og:image:height': '630', 'og:image:alt': 'Escudo de Black Talon [URSS]' };
  for (const [property, value] of Object.entries(expected)) {
    const tags = document.head.querySelectorAll(`meta[property="${property}"]`);
    assert.equal(tags.length, 1, `${path}: expected one ${property}`);
    assert.equal(tags[0].content, value, `${path}: ${property}`);
  }
  if (path === '/') assert.equal(title, 'Black Talon [URSS] | Clan de PokeMMO');
  titles.add(title); descriptions.add(description); canonicals.add(canonical);
  if (['/actividades/misiones','/actividades/sorteos','/actividades/red-wings-academy','/actividades/eventos-semanales','/recuerdos'].includes(path)) {
    const critical = html.match(/<style>([\s\S]*?)<\/style>/)?.[1];
    assert.ok(critical, `${path}: missing inline critical styles`);
    assert.ok(html.indexOf('<style>') < html.indexOf('<body'), `${path}: critical styles must precede body`);
    assert.match(critical, /:root\[data-js\][\s\S]*?:where\(\.cinematic\)\s*~\s*\.cinema-page\s*\{\s*display:\s*none/);
    assert.match(critical, /:root:not\(\[data-js\]\)[\s\S]*?\.cinematic,\s*\.replay[\s\S]*?display:\s*none/);
    const names = { '/actividades/misiones': 'missions', '/actividades/sorteos': 'sorteos', '/actividades/red-wings-academy': 'academy', '/actividades/eventos-semanales': 'events', '/recuerdos': 'memories' };
    assert.ok(critical.includes(`[data-presentation-seen="${names[path]}"]`), `${path}: missing seen-state selector`);
    if (['/actividades/misiones', '/actividades/sorteos'].includes(path)) {
      const document = new JSDOM(html).window.document;
      assert.ok(document.querySelector('.cinema-page.cinema-active'), `${path}: missing cinematic body classes`);
    } else {
      assert.match(html, /class="cinema-page cinema-active"/);
    }
    assert.match(html, /<h1[^>]*>/);
  }
}
assert.equal(titles.size, paths.length); assert.equal(descriptions.size, paths.length); assert.equal(canonicals.size, paths.length);
const sitemap = await readFile(join(root, 'browser', 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(new Set(urls), canonicals); assert.equal(urls.length, paths.length);
assert.ok(!sitemap.includes('index.csr.html'));
assert.ok(internalLinks > 0, 'Expected rendered internal links');
console.log(`Verified ${paths.length} prerendered routes, ${internalLinks} internal links, unique metadata and matching sitemap; five cinematic bodies present.`);
