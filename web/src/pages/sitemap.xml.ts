import type { APIRoute } from 'astro';

// Every built page, from Astro's own page list.
const pages = import.meta.glob('./**/*.astro');
import { jobs } from '../lib/jobs';
import { load } from '../lib/data';

export const GET: APIRoute = ({ site }) => {
  const statics = Object.keys(pages)
    .map((p) => p.replace(/^\.\//, '/').replace(/index\.astro$/, '').replace(/\.astro$/, '/'))
    .filter((p) => !p.includes('[') && !/\/(404|bookmarks)\/?$/.test(p));
  // lastmod only where there's a real date: a date that changes every build is ignored by Google.
  const urls: [string, string][] = [
    ...statics.map((u): [string, string] => [u, '']),
    ...jobs().map((j: any): [string, string] => [`/jobs/${j.slug}/`, /^\d{4}-\d\d-\d\d/.test(j.posted ?? '') ? j.posted.slice(0, 10) : '']),
    ...(load<any>('events.json')?.events ?? []).map((e: any): [string, string] => [`/events/${e.slug}/`, '']),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(([u, d]) => `  <url><loc>${new URL(u, site)}</loc>${d ? `<lastmod>${d}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
