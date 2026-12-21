# HANDOFF — CV Website & Aden Hub PWA (`kingithegreat.github.io`)
- **Updated:** 2026-12-22 00:01 NZDT
- **Last Tool:** Antigravity
- **Branch:** `main` (pushed live to `origin/main` — GitHub Pages & Vercel)

## Verified State
- Portfolio & CV refreshed in the Gion night theme (`#141043` / `#5CE0BE` / `#7FE9F5`) and single-file setup.
- `index.html`: `39` repos, `6 live`, HomeBot `v1.1`, updated ticker (`Next.js`, `Supabase`, `Capacitor`, `n8n`), `schema.org` `Person` JSON-LD, balanced 8-card bento grid with 4 eager `.webp` live previews (`preview-businessflow.webp`, `preview-nuvu-radio.webp`, `preview-tactical-command.webp`, `preview-explorer-passport.webp` — 10.9–48.5 KB each), `IT support & skills` card replacing duplicate Education in `#background`, `560px` mobile nav breakpoint, `.job.tile:hover` double-translate fix, reduced-motion `.bio` fix, and one-click `Copy email address` button (phone kept PDF-only).
- `cv-source.html` restored from `645b25c:cv.html` with Tauranga / Bay of Plenty copy, both commendation letters, and updated projects (HomeBot `v1.1`, BusinessFlow, Nuvu Radio, Tactical Command + 9 Roblox CI games + Explorer Passport). Rebuilt `cv/aden-kingi-cv.pdf` cleanly to exactly 2 pages via headless Edge.
- `work-config.json` & `work.html`: rebuilt cleanly (`23` projects, `692` carried-over tests across 9 game suites, `9` games, `8` live links) with matching inline SVG `AK` favicon.
- `og.png`: regenerated at `1200x630` in Gion night theme with Fibonacci constellation orb.
- CI cleanup: deleted duplicate `.github/workflows/screenshots.yml` (keeping `visual-verify.yml`).
- Verified visually and functionally: valid JSON-LD + all 5 JS scripts pass `node --check`, UTF-8 clean, all 4 `.webp` previews and PDF visually inspected via `read_file`.

## Known Issues / Blockers
- `WORK_PAT` secret in GitHub Actions is missing/expired, so `work.html` carries over the `692` private Roblox game test counts from the previous build.
- Custom domain `adenkingi.dev` (`~NZ$15–22/yr`) is parked on funds; live GitHub Pages & Vercel deployments work fine without it.

## Exact Next 3 Steps
1. Add/rotate `WORK_PAT` in GitHub Actions Secrets (`Settings -> Secrets and variables -> Actions`) and run **Refresh proof-of-work page** so all 9 private Roblox test suites count live daily.
2. Re-sync `/hub/data.json` via `aden-hub/scripts/sync_hub_app.py` after major `projects.yaml` milestones.
3. Optional: add LinkedIn card if active, or register and attach `adenkingi.dev` when ready.
