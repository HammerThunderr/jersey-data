// Turns Jersey Met's words into a Material Symbols icon name.
export function wxIcon(text: string, night = false): string {
  const t = (text || '').toLowerCase();
  if (/thunder/.test(t)) return 'thunderstorm';
  if (/snow|sleet/.test(t)) return 'weather_snowy';
  if (/heavy rain/.test(t)) return 'rainy_heavy';
  if (/rain|shower|drizzle/.test(t)) return 'rainy';
  if (/fog|mist/.test(t)) return 'foggy';
  if (/sunny|clear|sun/.test(t) && /cloud/.test(t)) return night ? 'partly_cloudy_night' : 'partly_cloudy_day';
  if (/sunny|clear|sun/.test(t)) return night ? 'nights_stay' : 'clear_day';
  if (/cloud|overcast/.test(t)) return 'cloud';
  return 'partly_cloudy_day';
}
/*icons*/ ['thunderstorm', 'weather_snowy', 'rainy_heavy', 'rainy', 'foggy', 'partly_cloudy_night', 'partly_cloudy_day', 'nights_stay', 'clear_day', 'cloud', 'air', 'umbrella', 'wb_twilight', 'waves', 'warning'];
