# CominiLab website

The public website for CominiLab: the landing page that leads parents into the web app, plus the Approach, Curriculum, Our Story, Blog, Contact and Videos pages.

It is a Next.js 16 site built as static files (`output: "export"`, written to `out/`).

## If you are working on Videos (the future CominiTube)

**Only work inside the Videos route.** Everything else on this site belongs to other people and is changed only when the owner asks for it.

The one exception is the **landing page** (`/`). It is the front door to the web app. Change it only when the owner asks for a landing-page change, and keep that change in its own commit.

### Files you may change

| What | Where |
|---|---|
| The pages (list, topic, watch, one page per video) | `app/resources/videos/**` |
| The page code and its styles | `app/_lab/videos/pages.tsx`, `app/_lab/videos/videos.css` |
| The components | `components/lab/videos/**` |
| Data loading and the video model | `lib/videos/**` (`data.ts` at build time, `live.ts` in the browser, `model.ts`) |
| The build scripts for videos | `scripts/fetch-videos.mjs`, `scripts/prune-video-pages.mjs` |
| The saved copy of the library | `content/videos/library.json`, `public/data/videos-library.json` (written by `npm run videos`; do not edit by hand) |

### Files you must not change

These are shared by the whole site, so a change here alters every page:

- `app/layout.tsx`, `app/_lab/layout.tsx`, `app/globals.css`, `app/_lab/lab.css`
- `components/lab/Nav.tsx` (the menu, including its Videos link), the footer, and anything else in `components/lab/` outside `videos/`
- `lib/lab/**` (site address, share previews, contact form), `app/robots.ts`, `app/sitemap.ts`
- `next.config.ts`, `package.json` scripts, `firebase/**`
- Every other route: `app/page.tsx` and `app/_lab/story/**` (the landing page, see the exception above), `approach`, `curriculum`, `our-story`, `blog`, `contact`
- `public/` outside `public/data/videos-library.json`. Note: `public/lab/video/` holds the landing page's clips, not the Videos pages.

If you need something changed in a shared file (for example, a new menu item or a sitemap change), ask the owner first.

## Where the videos come from

CominiTube (repo `CominiLearning/cominiTube`, its own Firebase project `cominitube`) publishes its whole library as one Firestore document, `library/current`.

- **This site only reads that document. It never writes to it, and it never changes the cominiTube repo.**
- `scripts/fetch-videos.mjs` runs before every build (`prebuild`). It saves a copy so the build can make one page per video, for search and link previews.
- In the browser, `lib/videos/live.ts` reads the live document again, so new or removed videos show without a rebuild. If Firestore can't be reached, it uses the saved copy in `public/data/`.
- `scripts/prune-video-pages.mjs` runs after the build (`postbuild`). It drops Next's navigation files beside the ~1,300 video pages, which would otherwise more than double the site's size. Video pages are opened with plain links, never `next/link`.

## Running it

```
npm install
npm run dev          # local dev server
npm run videos       # refresh the saved copy of the library only
npm run build        # fetch videos, build the static site into out/, prune
```

To check a production build locally, serve `out/` with any static server.

The site's address comes from `NEXT_PUBLIC_SITE_URL` (default: production). A staging build sets it:

```
NEXT_PUBLIC_SITE_URL=https://comini-lab-redesign-stagging.web.app npm run build
```

Any address other than production tells search engines not to index the site.

## Git and deploys

- `main` on `CominiLearning/cominilab-homepage-new-nextjs` is the source of truth.
- Work on a branch named for your change (for example `videos/topic-filters`) and open a pull request. Don't push to `main` directly.
- Don't deploy. The owner decides when the site goes to staging or production.
- Write plain copy without em dashes, as the rest of the site does.
