# Light Express landing page

The "coming soon" page for **Light Express**, the courier app by Limelight Couriers, served at
<https://limelightcouriers.com.ng>. Frontend only: React, TypeScript, Vite and styled-components.

## Run it

```bash
nvm use          # Node version from .nvmrc (20.19; 22 and 24 also work)
npm install
npm run dev      # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run build` | Typecheck and build into `dist/` |
| `npm run preview` | Serve the built site |
| `npm test` | Vitest tests |
| `npm run lint` | ESLint |

## Structure

```
src/app        shell: providers, routes, the page that orders the sections
src/features   hero, app-features, how-it-works, launch-cta, store-availability, not-found
src/shared     components and UI used by more than one feature
src/theme      tokens, light and dark themes, global styles
```

A layer imports only from the layers below it, and a feature is imported only through its `index.ts`.
The design is described in [Architecture.md](Architecture.md).

## Changing the content

Wording lives in each feature's `data/content.ts`.

## Launch day

1. Put the two listing addresses in `src/features/store-availability/data/stores.ts`. The tiles become links.
2. Replace those tiles with Apple's and Google's official badges, following their guidelines.
3. Update the "coming soon" wording: `hero`, `launch-cta` and `app-features` content files, `Footer.tsx`,
   the `<head>` of `index.html`, and `public/og-image.png`.
4. Update the tests that expect "Coming soon".

## Deploy

Set up for Vercel (`vercel.json`): build command `npm run build`, output folder `dist`.
Add `limelightcouriers.com.ng` as the project's domain. The address also appears in `index.html`,
`public/robots.txt` and `public/sitemap.xml`; change all three if the domain changes.
If you use `www`, redirect it to the address without `www`.
