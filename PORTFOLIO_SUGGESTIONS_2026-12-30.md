# Portfolio Upgrade Suggestions & Asset Checklist

> **Date:** 2026-12-30  
> **Status:** **NOT IMPLEMENTED** — Pending real screenshots & live demo URLs.

Track pending upgrades for **Yash's Portfolio (`yash-portfolio`)**.  
Whenever you've collected screenshots and live demo URLs, fill in the table below (or share them in chat) and we'll apply everything in one pass.

---

## 1. Screenshots & Live Demo Links to Collect

| # | Project | Live Demo URL | Screenshot Path (`public/images/projects/...`) | Status |
| --- | --- | --- | --- | --- |
| 1 | **Sankalp Study Library** | `https://sankalpstudylibrary-demo.vercel.app/?v=2` | *(pending real screenshot)* | Live link ready |
| 2 | **FileForge** | *(deploy `frontend/` to Vercel)* | *(pending real screenshot)* | Pending |
| 3 | **DocuCollect** | *(optional live demo)* | *(pending real screenshot)* | Pending |
| 4 | **SheetMail** | *(optional live demo)* | *(pending real screenshot)* | Pending |
| 5 | **HTML → MP4 Offline Studio** | Offline only (local tool) | *(pending studio screenshot)* | Local only |
| 6 | **NevixCode** | *(deploy to Vercel)* | *(pending real screenshot)* | Pending |
| 7 | **IronCore Fitness** | *(deploy to Vercel)* | *(pending real screenshot)* | Pending |
| 8 | **Government Services Portal** | *(deploy static HTML)* | *(pending real screenshot)* | Pending |
| 9 | **Nalanda Institute** | `https://nalandainstitute.vercel.app/` | *(pending real screenshot)* | Live link ready |
| 10 | **Vance Cinema** | *(deploy to Vercel)* | *(pending real screenshot)* | Pending |
| 11 | **Aarogya Health Clinic** *(optional)* | *(deploy static HTML)* | *(pending real screenshot)* | Optional |

---

## 2. Priority Upgrades

### High Impact
- [ ] **Replace SVG mock thumbnails with real UI screenshots** (1200×675 or 1600×900 `.png` / `.webp`) once collected above.
- [ ] **Add WhatsApp / Social Preview Card** (`src/app/opengraph-image.tsx` `1200×630` PNG, `src/app/apple-icon.tsx` `180×180` PNG, and dynamic `metadataBase` in `src/app/layout.tsx`).
- [ ] **Deploy live sandbox previews** for **FileForge (browser engine)**, **IronCore Fitness**, **Vance Cinema**, and **NevixCode**.
- [ ] **Add real social profile URLs** in `src/data/site.ts` (replace placeholder `linkedin` and `twitter` handles).

### Code Quality & Cleanup
- [ ] Fix the 4 pre-existing ESLint errors:
  - `src/components/layout/CustomCursor.tsx` (`react-hooks/set-state-in-effect`)
  - `src/components/layout/Navbar.tsx` (`react-hooks/set-state-in-effect`)
  - `src/components/providers/SmoothScrollProvider.tsx` (`react-hooks/refs`)
- [ ] Remove 15 unused-variable/import ESLint warnings across `about`, `contact`, `projects/[slug]`, `AIAssistedWorkflow`, `AboutPreview`, `Hero`, `SkillsSection`, and `WhatIBuild`.
- [ ] Delete unused legacy placeholder SVGs in `public/images/projects/` (`luxe-thumb.svg`, `veloce-thumb.svg`, `nexus-thumb.svg`, `payflow-thumb.svg`, `hooksync-thumb.svg`, `prompt-thumb.svg`) and starter SVGs in `public/` (`file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`).

### Conversion & Business Polish
- [ ] Update `src/data/services.ts` with transparent *"Starting from"* packages (*Business Website*, *Custom Web App / Management System*, *Automation & Integrations*).
- [ ] Add a **`Live Demo Available`** filter pill on `/projects`.
- [ ] Add a **Downloadable 1-Page Profile / Resume PDF** link for client outreach.
- [ ] Optionally add **Aarogya Health Clinic** to `src/data/projects.ts` for healthcare representation.
