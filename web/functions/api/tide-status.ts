// Cloudflare Pages Function: live marina gate and causeway status from
// Ports of Jersey at /api/tide-status. Their file has no CORS, so this
// passes the tide part through, at most every 2 minutes.
const SRC = 'https://pojcdn.blob.core.windows.net/data/weather.json';

const PLACES: [string, string, string][] = [
  // key in the file, name, who it's for
  ['marina', 'St Helier Marina gate', 'boats'],
  ['ElizabethMarina', 'Elizabeth Marina gate', 'boats'],
  ['ElizabethCastle', 'Elizabeth Castle causeway', 'walkers'],
  ['StAubins', "St Aubin's Fort causeway", 'walkers'],
  ['Corbiere', 'Corbière lighthouse causeway', 'walkers'],
  ['Havre', 'Havre des Pas bathing pool', 'swimmers'],
];

export const onRequestGet = async () => {
  try {
    const res = await fetch(SRC, { cf: { cacheTtl: 120, cacheEverything: true } } as RequestInit);
    if (!res.ok) throw new Error(`Ports of Jersey ${res.status}`);
    const raw: any = await res.json();
    const t = raw?.CurrentTide ?? {};
    const places = PLACES.filter(([k]) => t[`${k}Status`]).map(([k, name, for_]) => ({
      name,
      for: for_,
      open: String(t[`${k}Status`]).toLowerCase() === 'open',
      changes: t[`${k}Time`] || '',
    }));
    const next = [1, 2]
      .map((i) => ({ type: t[[0, 'first', 'second'][i] + 'TideStatus'], time: t[[0, 'first', 'second'][i] + 'TideTime'], height: t[[0, 'first', 'second'][i] + 'TideHight'] }))
      .filter((x) => x.type);
    return Response.json(
      { live: true, updated: raw?.TimeStamp ?? '', height: t.CurrentTideHeight ?? '', next, places },
      { headers: { 'Cache-Control': 'public, max-age=120' } },
    );
  } catch (e) {
    return Response.json({ live: false, error: String(e) }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
};
