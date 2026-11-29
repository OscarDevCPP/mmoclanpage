import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

// Angular's manifest is derived from the router catalogue used to prerender.
// Read each route's canonical so the sitemap cannot invent a second URL policy.
const output = 'dist/black-talon';
const { routes } = JSON.parse(await readFile(join(output, 'prerendered-routes.json'), 'utf8'));
const urls = [];
for (const path of Object.keys(routes)) {
  const html = await readFile(join(output, 'browser', path, 'index.html'), 'utf8');
  const matches = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"[^>]*>/g)];
  if (matches.length !== 1) throw new Error(`Expected exactly one canonical for ${path}`);
  urls.push(matches[0][1]);
}
if (new Set(urls).size !== urls.length) throw new Error('Duplicate canonical URLs');
await writeFile(join(output, 'browser', 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`).join('\n')}\n</urlset>\n`);
