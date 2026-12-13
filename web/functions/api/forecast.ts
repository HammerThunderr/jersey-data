// Cloudflare Pages Function: hour-by-hour forecast, wind gusts, UV and sea
// temperature for St Helier at /api/forecast, from Open-Meteo (open data,
// CC BY 4.0). Cached for 15 minutes so every visitor shares one request.
const LAT = 49.186, LON = -2.106; // St Helier
const SEA_LAT = 49.16, SEA_LON = -2.12; // St Aubin's Bay, out at sea
const TZ = 'Europe/London';

const FORECAST =
  `https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
  '&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,is_day' +
  '&hourly=temperature_2m,precipitation_probability,weather_code,wind_speed_10m,wind_gusts_10m,wind_direction_10m,uv_index,is_day' +
  '&daily=uv_index_max,wind_gusts_10m_max' +
  `&wind_speed_unit=mph&timezone=${encodeURIComponent(TZ)}&forecast_days=3`;
const MARINE =
  `https://marine-api.open-meteo.com/v1/marine?latitude=${SEA_LAT}&longitude=${SEA_LON}` +
  `&current=sea_surface_temperature,wave_height&timezone=${encodeURIComponent(TZ)}`;

const get = async (url: string) => {
  const r = await fetch(url, { cf: { cacheTtl: 900, cacheEverything: true } } as RequestInit);
  if (!r.ok) throw new Error(`Open-Meteo ${r.status}`);
  return (await r.json()) as any;
};

export const onRequestGet = async () => {
  try {
    const [f, m] = await Promise.all([get(FORECAST), get(MARINE).catch(() => null)]);
    const h = f.hourly ?? {};
    const nowHour = String(f.current?.time ?? '').slice(0, 13);
    let start = (h.time ?? []).findIndex((t: string) => t.slice(0, 13) === nowHour);
    if (start < 0) start = 0;
    const hours = (h.time ?? []).slice(start, start + 24).map((t: string, i: number) => {
      const k = start + i;
      return {
        time: t,
        temp: h.temperature_2m?.[k],
        rain: h.precipitation_probability?.[k],
        code: h.weather_code?.[k],
        wind: h.wind_speed_10m?.[k],
        gust: h.wind_gusts_10m?.[k],
        dir: h.wind_direction_10m?.[k],
        uv: h.uv_index?.[k],
        day: h.is_day?.[k] === 1,
      };
    });
    const c = f.current ?? {};
    return Response.json(
      {
        live: true,
        updated: c.time,
        now: {
          temp: c.temperature_2m,
          feels: c.apparent_temperature,
          code: c.weather_code,
          wind: c.wind_speed_10m,
          gust: c.wind_gusts_10m,
          dir: c.wind_direction_10m,
          day: c.is_day === 1,
        },
        today: { uvMax: f.daily?.uv_index_max?.[0], gustMax: f.daily?.wind_gusts_10m_max?.[0] },
        sea: m?.current ? { temp: m.current.sea_surface_temperature, waves: m.current.wave_height } : null,
        hours,
      },
      { headers: { 'Cache-Control': 'public, max-age=900' } },
    );
  } catch (e) {
    return Response.json({ live: false, error: String(e) }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
  }
};
