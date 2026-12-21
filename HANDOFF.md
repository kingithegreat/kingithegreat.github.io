# HANDOFF — CV Website & Aden Hub PWA (`kingithegreat.github.io`)
- **Updated:** 2026-12-21 23:45 NZDT
- **Last Tool:** Antigravity
- **Branch:** `main` (local commit ahead of `origin/main` — awaiting Aden's push OK)

## Verified State
- Personal developer portfolio & CV site refreshed while keeping the Gion night aesthetic (`#141043` / `#5CE0BE` / `#7FE9F5`) and single-file ethos.
- `index.html`: updated stats (`39` repos, `6 live`, HomeBot `v1.1`), stack ticker (`Next.js`, `Supabase`, `Capacitor`, `n8n`), `schema.org` `Person` JSON-LD, balanced 8-card bento grid (added `Nuvu Radio` and `Explorer Passport`, marked `BusinessFlow` billing as `Stripe integrated`, added `target="_blank" rel="noopener noreferrer"` on external links), fixed `.job.tile:hover` double-translate jump and reduced-motion `.bio` selector, and added one-click `Copy email address` button.
- `work-config.json` & `work.html`: rebuilt cleanly via `node scripts/build-work.mjs` (`23` projects, `692` carried-over tests across 9 game suites, `9` games, `8` live links). Added inline SVG `AK` favicon in `scripts/build-work.mjs`.
- `og.png`: regenerated at `1200x630` in the Gion night theme with Fibonacci constellation orb and updated metadata (`39 repos · 92% BAIT · 6 live apps & games`).
- Verified: valid JSON-LD + all 5 JS scripts pass `node --check`; headless Edge screenshots inspected for desktop hero, full bento grid, proof-of-work page, and `og.png`.

## Known Issues / Blockers
- Not pushed to GitHub yet (awaiting Aden's explicit OK before `git push`).
- `WORK_PAT` secret in GitHub Actions is missing/expired, so `work.html` carries over the `692` private Roblox game test counts from the previous build.
- Custom domain `adenkingi.dev` (`~NZ$15–22/yr`) is parked on funds; live Vercel & GitHub Pages deployments work fine without it.
- `build_cv.py` is outdated (old Auckland draft); `cv/aden-kingi-cv.pdf` has no editable HTML source in-repo.

## Exact Next 3 Steps
1. Review local changes and approve `git push` to deploy live to GitHub Pages and Vercel.
2. Add/rotate `WORK_PAT` in GitHub Actions Secrets so `work.html` re-reads all 9 private Roblox test suites live daily.
3. Optional high-impact polish: replace duplicate Education card in `#background` with an IT Support & Skills card, restore editable HTML source for `cv/aden-kingi-cv.pdf`, and remove duplicate screenshot workflow (`screenshots.yml` vs `visual-verify.yml`).
