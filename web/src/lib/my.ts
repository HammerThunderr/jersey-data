// The visitor's alert interests, kept in this browser and (when signed in)
// saved to Firestore je_alert_subscriptions/{uid} for the daily email.
// Field names match scripts/alerts/send_alerts.py.
import { store } from './client';

export type JobPrefs = { on: boolean; categories: string[]; keywords: string[]; gov: boolean };
export type PropertyPrefs = {
  on: boolean;
  type: 'sale' | 'rent';
  cats: string[];
  areas: string[];
  minPrice: number | null;
  maxPrice: number | null;
  minBeds: number | null;
};
export type EventPrefs = { on: boolean; categories: string[] };
export type My = { jobs: JobPrefs; property: PropertyPrefs; events: EventPrefs };

export const EMPTY: My = {
  jobs: { on: false, categories: [], keywords: [], gov: false },
  property: { on: false, type: 'sale', cats: ['residential'], areas: [], minPrice: null, maxPrice: null, minBeds: null },
  events: { on: false, categories: [] },
};

export function loadMy(): My {
  const m = store.get<Partial<My>>('my', {});
  return {
    jobs: { ...EMPTY.jobs, ...(m.jobs || {}) },
    property: { ...EMPTY.property, ...(m.property || {}) },
    events: { ...EMPTY.events, ...(m.events || {}) },
  };
}

export function saveMy(m: My) {
  store.set('my', m);
}

export const SALE_STEPS = [250000, 350000, 450000, 550000, 650000, 750000, 850000, 1000000, 1250000, 1500000, 2000000, 3000000];
export const RENT_STEPS = [750, 1000, 1250, 1500, 1750, 2000, 2500, 3000, 4000, 5000];
