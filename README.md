# Голоси Приорілля

Open static website about the villages along the Oril: the former Tsarychanka and Petrykivka lands, every settlement of the Mohyliv community, Kytaihorod, Petrykivka, and Kobeliaky and Krasne in Poltava oblast.

Ukrainian is the default language. English lives under `/en/`, Dutch under `/nl/`. There is no login. Every village page has a Video section ready for a future YouTube playlist. The channel is [youtube.com/@golosi.prioryllia](https://www.youtube.com/@golosi.prioryllia).

## Run it locally

```bash
npm install
npm run dev -- --host 127.0.0.1 --port 47231
```

Open `http://127.0.0.1:47231/`.

```bash
npm run build
npm run preview -- --host 127.0.0.1 --port 47231
```

The build writes a folder of HTML files to `dist/`. Any host that serves static files can publish it.

## GitHub Pages (free)

1. Push this repository to GitHub.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` builds the site and deploys it.
   - If the repository is named `something.github.io`, the site is served from `/`.
   - Otherwise it is a project site, served from `/repository-name/`. The workflow sets `BASE_PATH` for you.
4. After the first green run, the site is at `https://USER.github.io/REPOSITORY/`.

## Cloudflare Pages (free)

1. Create a Pages project and connect the Git repository.
2. Build settings:
   - Framework preset: Astro, or None
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Node version: 22
3. Leave `BASE_PATH` unset so it stays `/`.
4. Deploy. The `*.pages.dev` address is the public preview.

## Netlify (free)

1. New site from Git.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Leave `BASE_PATH` unset.
5. Deploy. The `*.netlify.app` address is the public preview.

## A custom domain later

The HTML does not have to change, except the canonical site URL.

1. In `astro.config.mjs`, `site` is `SITE_URL` or `https://golosi-prioryllia.pages.dev`. Set `SITE_URL` to `https://your.domain` when you build, so language links use the real address.
2. Keep `BASE_PATH=/` for a domain that serves the site at the root.
3. Point DNS at the host:
   - **GitHub Pages:** add the domain under Settings → Pages, then add the `A` records GitHub shows (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) or a `CNAME` to `USER.github.io`.
   - **Cloudflare Pages:** Custom domains → add the domain. If DNS is already on Cloudflare, the record is created for you.
   - **Netlify:** Domain management → add the domain, then set the `CNAME` or `A` record Netlify prints.
4. Wait for the certificate. `https://your.domain/` should show the Ukrainian home page, `/en/` English and `/nl/` Dutch.

## Add a village video later

On a village in `src/data/villages/`, append an item to `videos` with a public URL. Do not invent a playlist link. An empty list shows a note that the playlist will appear here, plus the channel link.

## Visual redesign (branch `redesign-2026-12`)

- Fonts (self-hosted via Fontsource, full Cyrillic): Playfair Display (headings), Marck Script (handwritten accents), Source Sans 3 (text).
- Photos (37, mostly nature and animals) live in `public/img/p/` as WebP in 480/960/1600 px widths and are listed with author and licence in `src/data/photos.json`; they also appear on the Sources page (`/sources/#photos`). All are from Wikimedia Commons (CC0, CC BY, CC BY-SA or public domain). Covers per village and galleries are chosen in `src/data/covers.ts`.
- Village covers come from the community of each village (`covers` in `src/data/covers.ts`); topic tags come from the sections of each village page (`src/lib/tags.ts`).
- The language switcher (UA / EN / NL) sits in the header and the footer of every page.
