// Every section of the site. Sections are added here as they're built.
export type Section = {
  key: string; // features.json key where one exists
  title: string;
  subtitle: string;
  icon: string; // Material Symbols name
  color: string;
  href: string;
  group: 'live' | 'work' | 'travel' | 'out' | 'info';
};

export const GROUPS: Record<Section['group'], string> = {
  live: 'Live & local',
  work: 'Work & home',
  travel: 'Getting around',
  out: 'Out & about',
  info: 'Useful info',
};

const ALL: Section[] = [
  { key: 'news', title: 'News', subtitle: 'Latest headlines', icon: 'newspaper', color: '#673AB7', href: '/news/', group: 'live' },
  { key: 'events', title: "What's On", subtitle: 'Events', icon: 'event', color: '#5E35B1', href: '/events/', group: 'out' },
  { key: 'roadworks', title: 'Roadworks', subtitle: 'Closures & delays', icon: 'remove_road', color: '#C62828', href: '/roadworks/', group: 'live' },
  { key: 'bus', title: 'Buses', subtitle: 'Live bus map', icon: 'directions_bus', color: '#00695C', href: '/bus/', group: 'travel' },
  { key: 'flights', title: 'Flights', subtitle: 'Live arrivals & departures', icon: 'flight_takeoff', color: '#0097A7', href: '/flights/', group: 'travel' },
  { key: 'ferries', title: 'Ferries', subtitle: 'Live sailings', icon: 'directions_boat', color: '#3949AB', href: '/ferries/', group: 'travel' },
  { key: 'jobs', title: 'Jobs', subtitle: 'Private sector vacancies', icon: 'work', color: '#1E88E5', href: '/jobs/', group: 'work' },
  { key: 'govJobs', title: 'Gov Jobs', subtitle: 'Government of Jersey', icon: 'account_balance', color: '#3949AB', href: '/gov-jobs/', group: 'work' },
  { key: 'property', title: 'Property', subtitle: 'Buy & rent', icon: 'home_work', color: '#6D4C41', href: '/property/', group: 'work' },
  { key: 'bookmarks', title: 'Saved', subtitle: 'Your saved jobs & homes', icon: 'bookmark', color: '#00897B', href: '/bookmarks/', group: 'work' },
];

/** Sections still being built, shown on the home page as "coming soon". */
export const COMING: { title: string; icon: string }[] = [
  { title: 'Bin Day', icon: 'delete' },
  { title: 'Pharmacies', icon: 'local_pharmacy' },
  { title: 'Weather & Tides', icon: 'waves' },
  { title: 'Webcams', icon: 'videocam' },
];

export function sections(features: Record<string, { enabled: boolean }> = {}): Section[] {
  return ALL.filter((s) => {
    const f = features[s.key];
    return !(f && f.enabled === false);
  });
}

export function section(key: string): Section {
  return ALL.find((s) => s.key === key)!;
}
