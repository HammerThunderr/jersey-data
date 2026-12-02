// Jersey jobs: private sector (gov.je Jobs in Jersey) and Government of
// Jersey vacancies (careers.gov.je).
import { load } from './data';
import { slugify } from './format';

export type Job = {
  id: string;
  slug: string;
  title: string;
  employer: string;
  category: string;
  hours: string; // "Full time" / "Part time" / ""
  contract: string; // e.g. "Permanent, Full time"
  salary: string;
  posted: string; // YYYY-MM-DD or ""
  notes: string;
  url: string;
};

let jobsCache: Job[] | null = null;
export function jobs(): Job[] {
  if (jobsCache) return jobsCache;
  const raw = load<any>('jobs.json')?.jobs ?? [];
  const seen = new Set<string>();
  jobsCache = raw
    .map((j: any): Job => {
      const id = String(j.jobId || '');
      return {
        id,
        slug: `${slugify(j.title || 'job')}-${id}`,
        title: String(j.title || 'Vacancy').trim(),
        employer: String(j.employer || '').trim(),
        category: j.category || '',
        hours: j.hours || '',
        contract: j.contract || '',
        salary: /^negotiable$/i.test(j.salary || '') ? '' : String(j.salary || ''),
        posted: j.posted || '',
        notes: String(j.description || '').trim(),
        url: j.url,
      };
    })
    .filter((j: Job) => j.id && !seen.has(j.id) && seen.add(j.id));
  return jobsCache!;
}

export type GovJob = {
  id: string;
  title: string;
  department: string;
  area: string;
  posted: string;
  url: string;
};

let govCache: GovJob[] | null = null;
export function govJobs(): GovJob[] {
  if (govCache) return govCache;
  govCache = (load<any>('gov_jobs.json')?.jobs ?? []).map((j: any): GovJob => ({
    id: String(j.id),
    title: j.title,
    department: j.department || '',
    area: j.area || '',
    posted: j.posted || '',
    url: j.url,
  }));
  return govCache!;
}
