# Public website release — 15 December 2026

Published the website from `9d7df1dd7598629d516ac522ccd07dfa6be017a2` to **https://lab.comini.in** in Firebase project `comini-lab-redesign`.

The incoming website changes were merged by fast-forward from `origin/main` into `release/site-production-20261215`. They include tablet layout changes across the site, side-by-side relief cards, updated Terms and Privacy text, and the current Every Duck Home artwork.

## Validation

- `NEXT_PUBLIC_SITE_URL=https://lab.comini.in npm run build` passed, including Next.js compilation, TypeScript and static export. The existing video-library refresh and output pruning completed.
- Browser checks at widths 390, 820 and 1440 found no horizontal page overflow or broken landing-page images. The tablet hero was inspected visually.
- Verified 199 local page asset references.
- After publishing, checked the homepage, Our Story, Approach, Curriculum, Contact, both legal pages, Videos, robots and sitemap against the exact export bytes. All matched. The homepage's 17 JS/CSS references and the updated duck-story image matched too.
- Opened the deployed homepage in the browser and verified it renders with the app entry links.

## Deployment scope and recovery

This was a website-only update. A Hosting candidate was populated from the live version's complete file map, then overlaid with the new site export. App-owned `/explainers/` files were preserved. The candidate's full file map and Hosting configuration were compared before finalization, and the live version was checked again immediately before release.

The existing learning-app HTML, JavaScript, images and fonts remain intact, including assets used by open tabs. Existing rewrites, headers and redirects were preserved. No backend, Firestore rules, authentication, billing, admin, native app or TestFlight change was deployed.

The existing app entry is `/assets/index-CVVPxa82.js`, SHA-256 `d0aa4789dff5fb282d8bfd6280efbcd74f5a23a7860c0d0aa6aba3d2961a1808`. The `/welcome`, `/start`, `/home` and `/THome` deep links were checked after release.

The new Hosting version is `3f3b64828055bef0`. The previous version, `34d5ea8d4754cb43`, remains available for rollback through Firebase Hosting release history. Exact release metadata and verification results are in the adjacent JSON files.
