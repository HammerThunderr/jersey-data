// What's on (Visit Jersey listings), shared by the build and the browser.
export type EventDate = { date: string; start: string; end: string };
export type JeEvent = {
  id: string;
  slug: string;
  title: string;
  summary: string;
  categories: string[];
  dates: EventDate[];
  start: string;
  end: string;
  venue: string;
  address: string;
  parish: string | null;
  lat: number | null;
  lng: number | null;
  priceFrom: number | null;
  priceTo: number | null;
  booking: boolean;
  website: string;
  organiser: string;
  phone: string;
  bus: string[];
  facilities: string[];
  image: string;
  url: string;
};

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const d = (iso: string) => new Date(iso + 'T12:00:00Z');
export const shortDay = (iso: string) => `${DOW[d(iso).getUTCDay()]} ${d(iso).getUTCDate()} ${MON[d(iso).getUTCMonth()]}`;
const dm = (iso: string) => `${d(iso).getUTCDate()} ${MON[d(iso).getUTCMonth()]}`;

/** Runs on lots of days (exhibitions, trails, markets). */
export const isLongRun = (e: JeEvent) => e.dates.length > 6;

/** "Sat 5 Dec · 11:00", "5–23 Dec" or "Until 31 Mar", from `today` on. */
export function dateLabel(e: JeEvent, today: string): string {
  const next = e.dates.filter((x) => x.date >= today);
  if (!next.length) return 'Finished';
  if (isLongRun(e)) return next[0].date <= today ? `On now · until ${dm(e.end)}` : `${dm(next[0].date)} – ${dm(e.end)}`;
  const first = next[0];
  const time = first.start ? ` · ${first.start}` : '';
  if (next.length === 1) return shortDay(first.date) + time;
  return `${shortDay(first.date)}${time} + ${next.length - 1} more date${next.length > 2 ? 's' : ''}`;
}

export function priceLabel(e: JeEvent): string {
  if (e.priceFrom == null) return '';
  if (e.priceFrom === 0 && !e.priceTo) return 'Free';
  const f = (n: number) => '£' + (Number.isInteger(n) ? n : n.toFixed(2));
  return e.priceTo && e.priceTo > e.priceFrom ? `${f(e.priceFrom)}–${f(e.priceTo)}` : e.priceFrom === 0 ? 'Free' : `From ${f(e.priceFrom)}`;
}
