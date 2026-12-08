<div align="center">

<img src="docs/screenshots/hero.png" alt="Four phone screens of Notice Board: the notice list in dark mode, Bangladesh Bank results filtered, closed notices hidden with days-left chips, and the list in light mode">

# Notice Board

### Bangladesh government job circulars in one table.
No accounts · no tracking cookies · every row links to the official notice · works without JavaScript

[![Open the board](https://img.shields.io/badge/Open-board.akibh.dev-black?style=for-the-badge&logo=cloudflarepages)](https://board.akibh.dev)

[![Deploy](https://github.com/akibh-dev/notice-board/actions/workflows/deploy.yml/badge.svg?branch=main)](https://github.com/akibh-dev/notice-board/actions/workflows/deploy.yml)
[![Version](https://img.shields.io/github/package-json/v/akibh-dev/notice-board?label=version&color=black)](package.json)
![Cloudflare Pages](https://img.shields.io/badge/Cloudflare-Pages-black?logo=cloudflarepages)
![TypeScript](https://img.shields.io/badge/TypeScript-5-black?logo=typescript)
![Astro 7](https://img.shields.io/badge/Astro-7-black?logo=astro)
![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS-4-black?logo=tailwindcss)

<sub><b>On a phone</b>: the full list · Bangladesh Bank results only · closed notices hidden · light mode</sub>

</div>

---

Notice Board puts Bangladesh government recruitment notices from **Teletalk Alljobs** and **Bangladesh Bank
e-Recruitment** into one searchable table at [board.akibh.dev](https://board.akibh.dev). It is for job seekers
who are tired of checking each portal one by one. It is a static site: no server, no sign-up, and every row
opens the original notice on the official site.

<div align="center">
<table>
<tr>
<td align="center" width="170">📋<br><b>One table</b><br>every source, newest first</td>
<td align="center" width="170">🔎<br><b>Search</b><br>title or organization</td>
<td align="center" width="170">🗂️<br><b>Filters</b><br>by source and type</td>
<td align="center" width="170">⏳<br><b>Days left</b><br>live deadline chips</td>
</tr>
<tr>
<td align="center">🔗<br><b>Shareable views</b><br>filters live in the URL</td>
<td align="center">📡<br><b>RSS and JSON</b><br>follow it your way</td>
<td align="center">🌗<br><b>Light and dark</b><br>dark by default</td>
<td align="center">🧱<br><b>Static</b><br>built from committed data</td>
</tr>
</table>
</div>

## 📋 One table

<table>
<tr>
<td width="300" align="center"><img src="docs/screenshots/board-dark.png" width="260" alt="Notice list on a phone, dark mode: each notice shows jobs and posts, posted date, deadline with a days-left chip, and an Open button"></td>
<td>

**Every notice in one list**, newest first, each with a button to the official notice.

- Columns: Notice · Posted · Deadline · Link
- Shows the job and post counts when the source lists them
- Marks admit cards, results and exam notices
- Rows are rendered at build time, so the list shows without JavaScript
- On narrow screens each row becomes a card with labelled dates

</td>
</tr>
</table>

## 🔎 Search and filters

<table>
<tr>
<td>

**Narrow the list down to the few notices you need.**

- Search matches the title and the organization as you type
- Filter by source (Teletalk, Bangladesh Bank) and by type (job, admit card, result, exam)
- Click a column header to sort by notice, posted date or deadline
- **Filters and sort are kept in the URL**, so you can bookmark or share a view
- No match? One click clears the filters

</td>
<td width="300" align="center"><img src="docs/screenshots/search.png" width="260" alt="Search for officer: 7 of 60 notices match"></td>
<td width="300" align="center"><img src="docs/screenshots/filters.png" width="260" alt="Bangladesh Bank e-Recruitment source and Result type selected: 9 of 60 notices"></td>
</tr>
</table>

## ⏳ Days left

<table>
<tr>
<td width="300" align="center"><img src="docs/screenshots/deadlines-all.png" width="260" alt="Sorted by deadline: past notices faded with a closed chip"></td>
<td width="300" align="center"><img src="docs/screenshots/deadlines.png" width="260" alt="Closed notices hidden: a red today chip and amber 1d left chips at the top"></td>
<td>

**Live deadline chips**, worked out in your browser, so they stay right even if the site was built days ago.

- Green: open · amber: three days or less · red: closes today
- Past deadlines show **closed** and the row fades
- The deadline day itself still counts as open
- **Hide closed** removes them in one click

</td>
</tr>
</table>

## 🧭 Not-found page

<table>
<tr>
<td>

**A compiler-style 404** instead of a dead end.

- Shows the broken path as an `error[E0404]` diagnostic
- Suggests the closest real page ("did you mean `/`?")
- One button back to the notices, and a link to report the broken link

</td>
<td width="300" align="center"><img src="docs/screenshots/not-found.png" width="260" alt="404 page: error E0404, no route matches /notice, help: did you mean /"></td>
</tr>
</table>

## 🌗 Light and dark

<table>
<tr>
<td align="center"><img src="docs/screenshots/desktop-dark.png" width="360" alt="Desktop table, dark mode"><br>Dark</td>
<td align="center"><img src="docs/screenshots/desktop-light.png" width="360" alt="Desktop table, light mode"><br>Light</td>
<td>

**Dark by default**, with a Light / Dark switch in the header.

- Your choice is saved on your device (`localStorage`)
- Same fonts, colours and brand rail as akibh.dev
- Fonts are self-hosted

</td>
</tr>
</table>

## Use it

Open **[board.akibh.dev](https://board.akibh.dev)**. Nothing to install.

- RSS: [board.akibh.dev/feed.xml](https://board.akibh.dev/feed.xml) (latest 100 notices)
- JSON: [board.akibh.dev/notices.json](https://board.akibh.dev/notices.json) (the full dataset)

> Notice Board is an unofficial aggregator. Always confirm details on the official notice before you apply.

## Architecture

```text
npm run fetch            (your machine: Teletalk API, Bangladesh Bank pages)
   ↓
data/sources/*.json      (committed, one file per source)
   ↓
scripts/build-data.ts    (validate, add stable IDs, sort; no network)
   ↓
data/notices.json → Astro → dist/ → Cloudflare Pages
```

Sources are fetched **on your machine**, not in CI: Bangladesh Bank rejects requests from GitHub-hosted runners.
Builds read only the committed JSON and make no network requests to the recruitment sites.

| Folder | What it holds |
| --- | --- |
| `src/sources/` | One adapter per source (`teletalk-alljobs.ts`, `bb-erecruitment.ts`), registered in `index.ts`; recorded HTML for tests |
| `scripts/` | `fetch.ts` (local refresh: 20 s timeout, 3 attempts), `build-data.ts` (offline assembly), source helpers |
| `data/sources/` | Saved captures, one versioned JSON file per source; committed |
| `src/lib/` | Types, dataset loading, saved-data validation, theme logic, unit tests |
| `src/pages/` | The table (`index.astro`), `feed.xml`, `notices.json`, 404, privacy and terms |
| `src/layouts/`, `src/components/`, `src/styles/` | Page shell, theme switch, logo, global CSS |
| `public/` | Fonts, icons, background patterns, Cloudflare `_headers` |
| `.github/workflows/` | `data-check.yml` (tests, checks, build on PRs) and `deploy.yml` (deploy `main`) |

## Build from source

Prerequisites: **Node 24** (see `.node-version`) and npm. CI uses Bun 1.3.

```sh
npm install
npm run dev        # assemble data and start the dev server
npm test           # vitest
npm run check      # astro check
npm run build      # validate saved data, assemble it, build dist/
npm run preview    # serve the production build
```

<details>
<summary><b>Refresh the saved notices before committing</b></summary>

```sh
npm install
npm run prepare:commit
git diff -- data/sources/
git add data/sources/
git commit -m "data: refresh saved notices"
git push
```

`prepare:commit` refreshes both sources locally, validates the files, runs checks and tests, and builds
the app. It does not run Git commands.

To refresh a single source, use `npm run fetch:bb` or `npm run fetch:teletalk`.
`npm run fetch` refreshes both without running the remaining checks.
Bangladesh Bank refreshes must run on a network that can reach Bangladesh Bank.

```text
data/
  sources/
    bb-erecruitment.json     # commit this
    teletalk-alljobs.json    # commit this
  notices.json              # generated; do not commit
```

Every source file includes `schemaVersion`, `sourceId`, `fetchedAt`, and `notices`.
Each successful capture replaces its file atomically; a failed refresh keeps the previous file.
See [the saved-data format](data/README.md).

</details>

<details>
<summary><b>Deployment</b></summary>

GitHub Actions runs tests and `npm run build` on every pull request. A push to `main` builds the site and
deploys `dist/` to Cloudflare Pages with `wrangler pages deploy`. The build validates and combines the
committed source files. It does not fetch either recruitment website, so new notices appear after you
refresh and commit the source files.

Secrets: `CLOUDFLARE_API_TOKEN` (Cloudflare Pages: Edit) and `CLOUDFLARE_ACCOUNT_ID`.

To add a source, write one adapter file in `src/sources/` and list it in `src/sources/index.ts`.

</details>

## Status

- [x] Teletalk Alljobs and Bangladesh Bank e-Recruitment sources
- [x] Search, source and type filters, sortable columns, state in the URL
- [x] Live days-left chips and Hide closed
- [x] RSS feed and JSON dataset
- [x] Light and dark themes
- [x] Offline build from committed data, deploy to Cloudflare Pages
- [x] Recorded-response tests for Bangladesh Bank pages, including the block page
- [ ] Recorded-response tests for Teletalk
- [ ] More sources: other banks, commissions, BPSC, DPE
- [ ] Bangla labels
- [ ] Merge duplicate notices across sources; archive expired ones

## Documentation

| Document | What it covers |
| --- | --- |
| [PLAN.md](PLAN.md) | Architecture, deploy, known risks, roadmap |
| [data/README.md](data/README.md) | Saved-data format and the refresh workflow |
| [Privacy](src/pages/privacy.astro) ([live](https://board.akibh.dev/privacy/)) | What the site stores and who hosts it |
| [Terms](src/pages/terms.astro) ([live](https://board.akibh.dev/terms/)) | Accuracy, takedowns and corrections, reuse of the RSS and JSON feeds |
| [deploy.yml](.github/workflows/deploy.yml) | How `main` reaches Cloudflare Pages |
