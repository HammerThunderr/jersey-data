import { load } from './data';

export type NewsItem = { title: string; summary: string; link: string; source: string; published: string; image: string; parish?: string; local?: boolean };

export function news(): NewsItem[] {
  return load<any>('news.json')?.items ?? [];
}
