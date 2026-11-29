import { provideExperimentalWebMcpTools } from '@angular/core';
import { GUIDES } from './guide-catalog';
import { OFFICIAL_SITE_URL } from './site-url';

const MAX_TOPIC_LENGTH = 100;
const MAX_RESULTS = 5;

export function isWebMcpPreviewHost(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
}

export function searchPublicResources(topic: unknown) {
  if (typeof topic !== 'string' || topic.length > MAX_TOPIC_LENGTH || !topic.trim()) return [];

  const words = normalize(topic).trim().split(/\s+/);
  return GUIDES.filter(({ title, category, subtitle, path }) => {
    const keywords = normalize(`${title} ${category} ${subtitle} ${path.replace(/[/-]/g, ' ')}`);
    return words.every(word => keywords.includes(word));
  }).slice(0, MAX_RESULTS).map(({ title, subtitle, path }) => ({
    titulo: title,
    descripcion: subtitle,
    enlace: new URL(path, OFFICIAL_SITE_URL).href,
  }));
}

export function provideWebMcpPreview() {
  return provideExperimentalWebMcpTools([{
    name: 'buscar_recursos_del_clan',
    description: 'Busca guías públicas del Compendio de Black Talon por tema. Devuelve hasta cinco títulos, descripciones breves y enlaces oficiales.',
    annotations: { readOnlyHint: true },
    inputSchema: {
      type: 'object',
      properties: { tema: { type: 'string', minLength: 1, maxLength: MAX_TOPIC_LENGTH } },
      required: ['tema'],
      additionalProperties: false,
    },
    execute: (args) => ({
      content: [{ type: 'text', text: JSON.stringify(searchPublicResources(args?.tema)) }],
    }),
  }]);
}
