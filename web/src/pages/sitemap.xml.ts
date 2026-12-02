import type { APIRoute } from 'astro';

// Every built page, from Astro's own page list.
const pages = import.meta.glob('./**/*.astro');
import { jobs } from '../lib/jobs';
import { load } from '../lib/data';

export const GET: APIRoute = ({ site }) => {
  const statics = Object.keys(pages)
    .map((p) => p.replace(/^\.\//, '/').replace(/index\.astro$/, '').replace(/\.astro$/, '/'))
    .filter((p) => !p.includes('[') && !/\/(404|bookmarks)\/?$/.test(p));
  const urls = [...statics, ...jobs().map((j) => `/jobs/${j.slug}/`), ...(load<any>('events.json')?.events ?? []).map((e: any) => `/events/${e.slug}/`)];
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${new URL(u, site)}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
};
