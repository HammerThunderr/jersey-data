// Cloudflare Pages Function: live spaces in the Government of Jersey's town
// car parks at /api/carparks. The open data file (updated every couple of
// minutes) can't be read by browsers directly (no CORS), so this passes it
// through, at most once a minute.
const SRC = 'https://sojpublicdata.blob.core.windows.net/sojpublicdata/carpark-data.json';

export const onRequestGet = async () => {
  try {
    const res = await fetch(SRC, { cf: { cacheTtl: 60, cacheEverything: true } } as RequestInit);
    if (!res.ok) throw new Error(`Government of Jersey ${res.status}`);
    const raw: any = await res.json();
    const list: any[] = raw?.carparkData?.Jersey?.carpark ?? [];
    const updated = String(raw?.carparkData?.Timestamp ?? raw?.Timestamp ?? '').replace(/^This information was updated at\s*/i, '');
    const carparks = list.map((c) => ({
      name: c.name,
      code: c.code,
      spaces: Number(c.spaces) || 0,
      type: c.type || '',
      status: c.status || '',
      open: c.carparkOpen !== false && !/closed/i.test(c.carparkInformation || ''),
      info: c.carparkInformation && c.carparkInformation !== 'Information goes here' ? c.carparkInformation : '',
      low: Number(c.numberOfSpacesConsideredLow) || 0,
    }));
    return Response.json({ live: true, updated, carparks }, { headers: { 'Cache-Control': 'public, max-age=60' } });
  } catch (e) {
    return Response.json({ live: false, error: String(e) }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
};
