// Leaflet with OpenStreetMap tiles. Browser-only.
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export { L };

export const JERSEY_CENTER: [number, number] = [49.2138, -2.1358];

export function createMap(el: HTMLElement, center: [number, number] = JERSEY_CENTER, zoom = 12) {
  const map = L.map(el, { scrollWheelZoom: false, zoomControl: true }).setView(center, zoom);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);
  // Let people scroll the page past the map; zoom with ctrl/cmd + wheel.
  el.addEventListener('wheel', (e) => {
    if (e.ctrlKey || e.metaKey) map.scrollWheelZoom.enable();
    else map.scrollWheelZoom.disable();
  });
  return map;
}

/** A coloured bus marker with the route number, pointing the way it's heading. */
export function busIcon(color: string, label: string, bearing: number | null) {
  const arrow = bearing == null || bearing < 0 ? '' : `<i style="transform:rotate(${bearing}deg)"></i>`;
  return L.divIcon({
    className: 'je-bus',
    html: `<span style="--c:${color}">${arrow}<b>${label}</b></span>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}
