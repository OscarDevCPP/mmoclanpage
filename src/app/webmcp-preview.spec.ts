import { describe, expect, it } from 'vitest';
import { isWebMcpPreviewHost, searchPublicResources } from './webmcp-preview';

describe('Vista previa de WebMCP', () => {
  it('limita la herramienta al navegador local', () => {
    for (const host of ['localhost', '127.0.0.1', '[::1]']) {
      expect(isWebMcpPreviewHost(host)).toBe(true);
    }
    for (const host of ['blacktalon.socamaru.site', 'localhost.example.com', '192.168.1.10']) {
      expect(isWebMcpPreviewHost(host)).toBe(false);
    }
  });

  it('busca por tema sin distinguir tildes o mayúsculas y devuelve solo los campos públicos', () => {
    expect(searchPublicResources('INTRODUCCION COMPETITIVO')).toEqual([{
      titulo: 'Introducción al competitivo',
      descripcion: 'Una primera mirada al PvP de PokeMMO',
      enlace: 'https://blacktalon.socamaru.site/compendio/pvp/fundamentos',
    }]);
  });

  it('limita los resultados a cinco enlaces oficiales', () => {
    const results = searchPublicResources('pve');
    expect(results).toHaveLength(5);
    expect(results.every(({ enlace }) => enlace.startsWith('https://blacktalon.socamaru.site/compendio/'))).toBe(true);
  });

  it('devuelve una lista vacía para entradas vacías, inválidas o sin coincidencias', () => {
    for (const input of ['', '   ', 'zz-sin-coincidencia', 'x'.repeat(101), undefined, 16]) {
      expect(searchPublicResources(input)).toEqual([]);
    }
  });
});
