# HANDOFF — CV Website & Aden Hub PWA (`kingithegreat.github.io`)
- **Updated:** 2026-12-22 00:25 NZDT
- **Last Tool:** Antigravity
- **Branch:** `main` (live at `ec2a2f0`; local polish commit ahead — awaiting Aden's push OK)

## Verified State
- Live deployment verified (`HTTP 200`) on GitHub Pages (`https://kingithegreat.github.io/`) and Vercel (`https://kingithegreat-github-io.vercel.app/`), including `work.html`, `cv/aden-kingi-cv.pdf` (`778,817` bytes, 2 pages), `og.png` (`117,133` bytes), and all 4 `.webp` previews (`10.9–48.5 KB`).
- Live CI screenshots (`ci-screenshots`) inspected: desktop hero & 390px mobile hero/nav are crisp; fixed two issues found in `mobile-full.png`:
  - `index.html`: scoped `@supports (animation-timeline: view())` scroll-reveal to `@media (min-width: 721px)` with softer `from{opacity:.15;transform:translateY(18px)}` and `entry 0% entry 28%` so tall mobile cards are always immediately visible.
  - `.github/workflows/visual-verify.yml`: added `paths:` filter (`index.html`, `work.html`, `assets/**`, `.github/workflows/visual-verify.yml`) so it skips 6-hourly `hub/data.json` syncs, and switched full-page captures to `deviceScaleFactor: 1` to avoid Chromium's 16,384px texture cap on tall mobile pages.
- Milestone logged in `aden-hub/projects.yaml` (`last_checked: "2026-12-22"`).

## Known Issues / Blockers
- Local mobile/CI fix commit on `main` not pushed yet (awaiting Aden's explicit push OK).
- `WORK_PAT` secret in GitHub Actions is missing (`gh secret list` returned empty), so `work.html` carries over the `692` private Roblox game test counts.
- Custom domain `adenkingi.dev` (`~NZ$15–22/yr`) is parked on funds; live GitHub Pages & Vercel deployments work fine without it.

## Exact Next 3 Steps
1. Review and approve `git push origin main` to ship the mobile scroll-reveal fix and scoped `visual-verify.yml`.
2. Add a `WORK_PAT` classic token (`repo` read scope) in GitHub Actions Secrets (`Settings -> Secrets and variables -> Actions`) and run **Refresh proof-of-work page**.
3. Optional: add LinkedIn card if active, or register and attach `adenkingi.dev` when ready.
