import assert from 'node:assert/strict';
import { test } from 'node:test';
import { assertPrerenderCoverage, expectedPrerenderPaths } from './expected-prerender-paths.mjs';

test('obtiene la portada, las guías y los capítulos del router real', async () => {
  const paths = await expectedPrerenderPaths();
  assert.ok(paths.includes('/'));
  assert.ok(paths.includes('/compendio/pve/navidad-2026'));
  assert.ok(paths.includes('/compendio/pve/speedrun-kanto/zafiro-team-rocket'));
});

test('acepta las rutas declaradas sin depender del total anterior ni del orden', () => {
  assert.doesNotThrow(() => assertPrerenderCoverage(['/', '/guia', '/guia/nuevo'], ['/guia/nuevo', '/guia', '/']));
});

test('identifica las rutas ausentes y las sobrantes aunque el total sea el mismo', () => {
  assert.throws(
    () => assertPrerenderCoverage(['/', '/guia/prevista'], ['/', '/guia/no-declarada']),
    { message: 'Rutas no prerenderizadas: /guia/prevista\nRutas prerenderizadas no declaradas: /guia/no-declarada' },
  );
});
