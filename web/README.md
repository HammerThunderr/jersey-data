# Jersey Now website

The Jersey Now website, built with [Astro](https://astro.build) from the JSON
files in `../docs` (made by the scrapers in `../scripts`). Every page is plain
HTML with a little JavaScript for search and filters.

## Run it on your computer

```
cd web
npm install
npm run dev
```

Then open http://localhost:4321.

## Build

```
npm run build
```

The finished site is in `dist/`. GitHub Actions (`.github/workflows/website.yml`)
builds it and publishes it to Cloudflare Pages.
