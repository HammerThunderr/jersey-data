// Cloudflare Pages Function: live Jersey Met weather warnings at
// /api/wx-warnings. Jersey Met's file can't be read by browsers directly
// (no CORS), and the GitHub copy only updates when its job runs, so this
// fetches it fresh, at most every 5 minutes.
const SRC = 'https://prodgojweatherstorage.blob.core.windows.net/data/JerseyWarningStatusXML.json';

const title = (s: string) => (s ? s[0].toUpperCase() + s.slice(1).toLowerCase() : '');

export const onRequestGet = async () => {
  try {
    const res = await fetch(SRC, { cf: { cacheTtl: 300, cacheEverything: true } } as RequestInit);
    if (!res.ok) throw new Error(`Jersey Met ${res.status}`);
    const raw: any = await res.json();
    const warnings = [];
    if (raw?.warningEnabled) {
      for (const [key, val] of Object.entries<any>(raw)) {
        if (!key.endsWith('Data') || !val || typeof val !== 'object') continue;
        warnings.push({
          type: val.WarningType || key.replace(/Data$/, ''),
          colour: title(String(val.Colour || '')),
          issued: val.Issued || '',
          message: val.WarningMessage || '',
          impacts: Array.isArray(val.Impacts) ? val.Impacts : [],
        });
      }
    }
    return Response.json({ live: true, warnings }, { headers: { 'Cache-Control': 'public, max-age=300' } });
  } catch (e) {
    return Response.json({ live: false, error: String(e) }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
};
