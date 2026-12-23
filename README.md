# YPNI Official Institutional Website (`nugraha.or.id`)

Official static-first institutional website of **YAYASAN PENDIDIKAN NUGRAHA INDONESIA (`YPNI`)**, built with **Astro**, **Tailwind CSS v4**, **self-hosted Fontsource (`Space Grotesk` + `Montserrat`)**, **bilingual routing (`ID` + `EN`)**, and **Decap CMS** (`public/admin/`).

## Key Governance Controls
- **Legal Identity:** `YAYASAN PENDIDIKAN NUGRAHA INDONESIA` (Akta No. 6, 29 Sep 2026; SK Menteri Hukum RI `AHU-0020728.AH.01.04.Tahun 2026`, 02 Oct 2026; NIB `1210260001298`).
- **State Classification (`YPNI-DEC-2026-004`):** `TK NUGRAHA` is `TRANSITION` (not yet operating); `SD`, `SMP`, `SMA`, and `SMK NUGRAHA` are `FUTURE`. Enforced by Zod schema (`isOperational: z.literal(false)`) in `src/content.config.ts`.
- **Donation Compliance Gate:** **LOCKED** (`donationModuleActive: false`). No active payment forms, QRIS, bank solicitation, or payment gateway routes exist in the active build.
- **Brand Assets:** Official verbatim PNGs from `OFFICIAL_YPNI_LOGO_ASSETS_2026` in `public/assets/logos/`. All Colorway B logos sit strictly on `#FFFFFF` or `#F7F4EE`.

## Local Development & Verification

```powershell
# Disable Astro telemetry if running in restricted environments
$env:ASTRO_TELEMETRY_DISABLED = "1"

npm.cmd run dev       # Local dev server
npm.cmd run build     # Build static site into dist/
node scripts/compliance-check.mjs   # Run automated Brand, Evidence, Donation Gate, Link & Asset QA
```

## Project Structure
- `src/content/units/` — State-controlled education roadmap entries (JSON, edited via Decap CMS or PR).
- `src/data/institutional.json` — Verified legal standing, statutory organs, and official contact details.
- `src/views/` — 10 shared bilingual view components (`ID` + `EN`).
- `src/pages/` — 20 thin route wrappers (10 Indonesian `/` + 10 English `/en/`).
- `public/admin/` — Decap CMS Git-backed editorial workflow config (`yp-nugraha-id/nugraha.or.id`, branch `main`).
- `.github/workflows/ci.yml` — Automated GitHub Actions check running `npm run build` and `node scripts/compliance-check.mjs` on pushes and PRs to `main`.
- `workers/inquiry-handler/` — Isolated Cloudflare Worker for `POST /api/inquiry` (not deployed; secrets configured via `wrangler secret put`).
- `scripts/compliance-check.mjs` — Automated post-build QA and compliance gate audit.

## Cloudflare Pages & Decap CMS Setup
1. **Cloudflare Pages:** Connect `https://github.com/yp-nugraha-id/nugraha.or.id` (branch `main`).
   - Build command: `ASTRO_TELEMETRY_DISABLED=1 npm run build && node scripts/compliance-check.mjs`
   - Build output directory: `dist`
   - Environment variables:
     - `NODE_VERSION` = `22`
     - `PUBLIC_DONATION_ENABLED` = `false` *(Donation Compliance Gate)*
     - `PUBLIC_TURNSTILE_SITE_KEY` = *(optional, add when live `/api/inquiry` is enabled)*
2. **Decap CMS Login (`github` backend):** Create a GitHub OAuth App pointing to your OAuth proxy on Cloudflare Pages Functions / Worker before enabling editor login at `/admin/`.
