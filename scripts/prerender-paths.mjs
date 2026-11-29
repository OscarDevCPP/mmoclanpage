import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

// The manifest includes Angular's deployment base; the browser output does not.
export async function prerenderPaths(root) {
  const html = await readFile(join(root, 'browser', 'index.html'), 'utf8');
  const base = html.match(/<base href="([^"]+)"/i)?.[1];
  if (!base || !base.startsWith('/') || !base.endsWith('/')) throw new Error('Unsupported build base');
  const prefix = base === '/' ? '' : base.slice(0, -1);
  const { routes } = JSON.parse(await readFile(join(root, 'prerendered-routes.json'), 'utf8'));
  return Object.keys(routes).map(path => {
    if (prefix && path !== prefix && !path.startsWith(prefix + '/')) throw new Error(`Route outside base: ${path}`);
    return path.slice(prefix.length) || '/';
  });
}
