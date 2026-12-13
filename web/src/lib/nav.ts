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
  { key: 'christmas', title: 'Christmas', subtitle: 'Festive guide', icon: 'celebration', color: '#B71C1C', href: '/christmas/', group: 'out' },
  { key: 'news', title: 'News', subtitle: 'Latest headlines', icon: 'newspaper', color: '#673AB7', href: '/news/', group: 'live' },
  { key: 'weather', title: 'Weather', subtitle: 'Jersey Met forecast', icon: 'partly_cloudy_day', color: '#0277BD', href: '/weather/', group: 'live' },
  { key: 'webcams', title: 'Webcams', subtitle: 'Beach & airport cams', icon: 'videocam', color: '#00838F', href: '/webcams/', group: 'live' },
  { key: 'radio', title: 'Radio', subtitle: 'Local stations', icon: 'radio', color: '#8E24AA', href: '/radio/', group: 'live' },
  { key: 'roadworks', title: 'Roadworks', subtitle: 'Closures & delays', icon: 'remove_road', color: '#C62828', href: '/roadworks/', group: 'live' },
  { key: 'parking', title: 'Car Parks', subtitle: 'Live spaces in town', icon: 'local_parking', color: '#1565C0', href: '/parking/', group: 'live' },
  { key: 'jobs', title: 'Jobs', subtitle: 'Private sector vacancies', icon: 'work', color: '#1E88E5', href: '/jobs/', group: 'work' },
  { key: 'govJobs', title: 'Gov Jobs', subtitle: 'Government of Jersey', icon: 'account_balance', color: '#3949AB', href: '/gov-jobs/', group: 'work' },
  { key: 'property', title: 'Property', subtitle: 'Buy & rent', icon: 'home_work', color: '#6D4C41', href: '/property/', group: 'work' },
  { key: 'cars', title: 'Cars', subtitle: 'Used cars for sale', icon: 'directions_car', color: '#455A64', href: '/cars/', group: 'work' },
  { key: 'alerts', title: 'Email Alerts', subtitle: 'New jobs, homes & events', icon: 'notifications', color: '#F57C00', href: '/my/', group: 'work' },
  { key: 'volunteer', title: 'Volunteer', subtitle: 'Give back', icon: 'volunteer_activism', color: '#43A047', href: '/volunteer/', group: 'work' },
  { key: 'bookmarks', title: 'Saved', subtitle: 'Your saved jobs & homes', icon: 'bookmark', color: '#00897B', href: '/bookmarks/', group: 'work' },
  { key: 'bus', title: 'Buses', subtitle: 'Live map & buses to your stop', icon: 'directions_bus', color: '#00695C', href: '/bus/', group: 'travel' },
  { key: 'flights', title: 'Flights', subtitle: 'Live arrivals & departures', icon: 'flight_takeoff', color: '#0097A7', href: '/flights/', group: 'travel' },
  { key: 'ferries', title: 'Ferries', subtitle: 'Live sailings', icon: 'directions_boat', color: '#3949AB', href: '/ferries/', group: 'travel' },
  { key: 'cruise', title: 'Cruise Ships', subtitle: "Who's due in", icon: 'sailing', color: '#1976D2', href: '/cruise/', group: 'travel' },
  { key: 'tides', title: 'Tides', subtitle: 'High & low water', icon: 'waves', color: '#00838F', href: '/tides/', group: 'travel' },
  { key: 'driving', title: 'Learn to Drive', subtitle: 'Instructors & tests', icon: 'directions_car', color: '#546E7A', href: '/driving/', group: 'travel' },
  { key: 'events', title: "What's On", subtitle: 'Events', icon: 'event', color: '#5E35B1', href: '/events/', group: 'out' },
  { key: 'places', title: 'Places', subtitle: 'Eat, drink & stay', icon: 'restaurant', color: '#E53935', href: '/places/', group: 'out' },
  { key: 'visitor', title: 'Visitor Guide', subtitle: 'Beaches & attractions', icon: 'explore', color: '#F4511E', href: '/visitor/', group: 'out' },
  { key: 'astronomy', title: 'Night Sky', subtitle: 'Stargazing tonight', icon: 'nights_stay', color: '#2E3A87', href: '/night-sky/', group: 'out' },
  { key: 'toilets', title: 'Public Toilets', subtitle: 'Map & access', icon: 'wc', color: '#00695C', href: '/toilets/', group: 'out' },
  { key: 'emergency', title: 'Emergency', subtitle: 'Useful numbers', icon: 'emergency', color: '#C62828', href: '/emergency/', group: 'info' },
  { key: 'pharmacy', title: 'Pharmacies', subtitle: 'Who is open now', icon: 'local_pharmacy', color: '#00897B', href: '/pharmacy/', group: 'info' },
  { key: 'bins', title: 'Bin Day', subtitle: 'Collections by parish', icon: 'delete', color: '#2E7D32', href: '/bins/', group: 'info' },
  { key: 'school_terms', title: 'School Terms', subtitle: 'Term dates', icon: 'school', color: '#5D4037', href: '/school-terms/', group: 'info' },
  { key: 'bank_holidays', title: 'Bank Holidays', subtitle: 'Public holidays', icon: 'flag', color: '#AD1457', href: '/bank-holidays/', group: 'info' },
  { key: 'forms', title: 'Gov Forms', subtitle: 'Apply & report online', icon: 'description', color: '#455A64', href: '/forms/', group: 'info' },
];

/** Sections still being built, shown on the home page as "coming soon". */
export const COMING: { title: string; icon: string }[] = [];

export function sections(features: Record<string, { enabled: boolean }> = {}): Section[] {
  return ALL.filter((s) => {
    const f = features[s.key];
    return !(f && f.enabled === false);
  });
}

export function section(key: string): Section {
  return ALL.find((s) => s.key === key)!;
}
