# HANDOFF — CV Website & Aden Hub PWA (`kingithegreat.github.io`)
- **Updated:** 2026-12-22 09:20 NZDT
- **Last Tool:** Antigravity
- **Branch:** `main` (synced with `origin/main` at `d1b2baf`, plus this local HANDOFF update)

## Verified State
- Live deployment verified (`HTTP 200`) on GitHub Pages (`https://kingithegreat.github.io/`) and Vercel (`https://kingithegreat-github-io.vercel.app/`), including `work.html`, `cv/aden-kingi-cv.pdf` (`778,817` bytes, 2 pages), `og.png` (`117,133` bytes), and all 4 `.webp` previews (`10.9–48.5 KB`).
- Mobile scroll-reveal fix (`789fd53`) and scoped `visual-verify.yml` (`paths:` + `deviceScaleFactor: 1` for full-page captures) are live; `Visual verify` run `50888831472` passed (`success`).
- `WORK_PAT` secret added and verified live: `Refresh proof-of-work page` run `50890078609` passed in 17s, pushed `d1b2baf` (`23/23 repos resolved, 739 tests counted across 9 suites`, `9 pushed in the last 90 days`, languages `Luau, TypeScript, JavaScript, HTML`, zero carry-over warning).
- `cv-source.html` restored and used to regenerate the 2-page `cv/aden-kingi-cv.pdf`.
- Milestone logged in `aden-hub/projects.yaml` (`last_checked: "2026-12-22"`).

## Known Issues / Blockers
- Custom domain `adenkingi.dev` (`~NZ$15–22/yr`) is parked on funds; live GitHub Pages & Vercel deployments work fine without it.

## Exact Next 3 Steps
1. Re-sync `/hub/data.json` via `aden-hub/scripts/sync_hub_app.py` after major `projects.yaml` milestones (auto-refreshed every 6 hours too).
2. Keep portfolio project cards & `cv-source.html` updated as new apps ship (e.g., Play Console release of Tactical Command / Princess Ninja).
3. Optional: add a LinkedIn link card if active, or register and attach `adenkingi.dev` when ready.
