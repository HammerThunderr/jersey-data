# Jersey Now

Jersey news, what's on, jobs, property and local services in one place — the data and website
behind **Jersey Now** (by Hammer Labs, makers of Manx One).

- `scripts/` — scrapers that collect public information into `docs/*.json`
  - `jobs/jobs.py` — private sector jobs from gov.je (Jobs in Jersey)
  - `jobs/gov_jobs.py` — Government of Jersey jobs from careers.gov.je
  - `property/` — listings from Jersey estate agents' own websites
  - `events/visit_jersey.py` — what's on, from Visit Jersey's events listings
  - `news/news.py` — headlines from local publishers' RSS feeds
  - `roads/roadworks.py` — roadworks and closures from m.gov.je
- Live flights, sailings and buses are read by the browser straight from Ports of Jersey and the Government of Jersey's open bus data.
- `docs/` — the data files (also served by GitHub Pages)
- `web/` — the website (Astro), published to Cloudflare Pages
- `.github/workflows/` — runs the scrapers on a schedule and publishes the site

Every item links back to its original source. Jersey Now is not affiliated
with the Government of Jersey, any parish or any agent listed.
