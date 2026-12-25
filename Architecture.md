# Light Express landing page: architecture and design

A "coming soon" page for **Light Express**, the courier app by **Limelight Couriers** (Uyo, Nigeria).
Frontend only: no backend, no API calls, no forms that collect data.

**Status:** architecture approved. Features 1 to 5 are approved; Feature 6 is built and awaiting review.

---

## 1. Goals and limits

| Goal | How |
| --- | --- |
| Announce the app | Clear "Coming soon" message in the first screen |
| Show both stores | Apple App Store and Google Play tiles, visibly **not clickable** |
| Look like the app | Same colours, font, glass surfaces, logo, light and dark themes |
| Feel professional | Purposeful animation, responsive from 320px up, accessible, fast |
| Easy launch day | Add the store links in one config file and the tiles become links |

Out of scope: backend, email signup or waitlist, accounts, analytics, ordering, tracking.

## 2. Tech stack

Versions follow `employment-databank-portal`, so both projects work the same way, except where the older
version has known security advisories. Node 20.19 (see `.nvmrc`).

| Concern | Choice | Why |
| --- | --- | --- |
| UI | React 18 + TypeScript (strict) | Same as the reference |
| Build | Vite 6 + `vite-tsconfig-paths` (`@/*` alias) | Same as the reference |
| Styling | styled-components 6 with a typed theme | Used by both the reference and the mobile app |
| Routing | react-router-dom 7 (6 has open security advisories) | `/` and a 404 now; room for `/privacy` and `/terms` later |
| Icons | lucide-react, plus inline SVG for store logos | The app uses Lucide |
| Font | Plus Jakarta Sans via `@fontsource` | The app's font, served from our own site |
| Animation | CSS keyframes + `IntersectionObserver` | No animation library needed |
| Tests | Vitest + Testing Library | Small set: theme, store tiles, routes |
| Lint | ESLint, same config as the reference | |
| Hosting | Static build; `vercel.json` rewrite as in the reference | |

Not carried over from the reference because nothing needs them: axios, TanStack Query, react-hook-form, zod,
auth context, Radix.

## 3. Folder structure

```
src/
├── main.tsx
├── app/                         Shell. May import from everything below.
│   ├── App.tsx
│   ├── providers.tsx            Theme provider + global styles
│   ├── routes.tsx
│   ├── ErrorBoundary.tsx
│   └── pages/LandingPage.tsx    Puts the feature sections in order
├── features/                    One folder per feature
│   ├── store-availability/      App Store / Google Play "coming soon" tiles
│   │   ├── components/
│   │   ├── data/stores.ts       status + URL per store (the launch switch)
│   │   └── index.ts
│   ├── hero/                    Headline, coming-soon badge, phone mockup
│   ├── app-features/            What the app does
│   ├── how-it-works/            Three steps
│   ├── services/                Deliveries now; Groceries and Drugs later
│   ├── launch-cta/              Closing coming-soon panel
│   └── not-found/
├── shared/                      Used by 2+ features
│   ├── components/              BrandMark, Navbar, Footer, Backdrop, Container, Reveal, ThemeToggle
│   ├── ui/                      Button, GlassCard, Badge
│   ├── hooks/                   useInView
│   └── lib/                     config, storage
├── theme/                       tokens, lightTheme, darkTheme, GlobalStyle, animations, media,
│                                ThemeModeProvider, styled.d.ts
└── assets/brand/                Logos copied from the mobile app
```

Inside a feature: `components/`, `data/`, `hooks/`, `index.ts`. Create only what is needed.

### Import rules

```
app/  →  features/  →  shared/  →  theme/
```

1. A layer imports only from layers to its right.
2. A feature is imported only through its `index.ts`.
3. One small difference from the reference: the page is composed in `app/pages`, so sections stay independent
   of each other. `hero` and `launch-cta` both use `store-availability`, which is the one allowed
   feature-to-feature import.

All page text lives in each feature's `data/` folder, so wording can change without touching layout.

## 4. Design system: "Liquid Obsidian", ported to the web

Taken from `light_mobile_app/src/theme`.

### Colours

| Token | Light | Dark |
| --- | --- | --- |
| Page base | `#EEF1F5` | `#07090D` |
| Background gradient | `#FFFFFF` → `#E3E8EF` | `#1F2633` → `#07090D` |
| Glass surface | `rgba(255,255,255,0.60)` | `rgba(31,38,51,0.55)` |
| Accent (lime) | `#A6D82E` | `#A6D82E` |
| Text on lime | `#1F2633` | `#1F2633` |
| Primary text | `#1F2633` | `#F4F6F8` |
| Secondary text | `#5B6577` | `#9AA3B2` |
| Large lime text | `#6E9A12` | `#A6D82E` |
| **Small lime text** (new) | `#4F7009` | `#A6D82E` |

The one addition is a darker lime for small text in light mode. The app's `#6E9A12` is about 3.3:1 on white,
below the 4.5:1 accessibility guideline for small text.

### Type, shape, material

- Plus Jakarta Sans 400 / 500 / 600 / 700. Web headings are larger than the app's and scale with `clamp()`.
- Corner radius 12 / 16 / 24 / pill. Spacing on a 4px grid.
- Glass: `backdrop-filter` blur, 1px border, soft top highlight. Solid fallback where blur is unsupported or the
  visitor asks for reduced transparency.
- Backdrop: radial gradient, faint 22px dot grid, two soft lime glows (as in the app's `Backdrop`).
- HUD corner brackets on the hero card, as on the app's home card.

### Light and dark

- Three choices, like the app: **System → Light → Dark**. Default is System.
- The choice is saved in `localStorage` (`le.theme`).
- A tiny script in `index.html` sets the theme before first paint, so there is no flash.

### Logo

- **Primary:** the app's lime bolt tile with electric arcs, plus the "Light Express" wordmark (navbar, hero,
  favicon).
- **Secondary:** the Limelight Couriers logo in the footer, on a white tile because its grey lettering would
  disappear on the dark background.

## 5. Page design

```
┌──────────────────────────────────────────────┐
│ [bolt] Light Express   Features  How   [◐]   │  Navbar (glass, sticky)
├──────────────────────────────────────────────┤
│  ● COMING SOON                ┌──────────┐   │
│  Send anything around Uyo.    │  phone   │   │  Hero
│  …relax, we dey bring am quick│  mockup  │   │
│  [ App Store: soon ] [ Play: soon ]      │   │
│                               └──────────┘   │
├──────────────────────────────────────────────┤
│  Features: many drop-offs · upfront prices   │  App features
│            live tracking · secure payment    │
├──────────────────────────────────────────────┤
│  1 Book  →  2 Pay  →  3 Track                │  How it works
├──────────────────────────────────────────────┤
│  Deliveries  | Groceries (soon) | Drugs (soon)│  Services
├──────────────────────────────────────────────┤
│  Something fast is coming. [store tiles]     │  Launch panel
├──────────────────────────────────────────────┤
│  Limelight Couriers · Uyo · © 2026           │  Footer
└──────────────────────────────────────────────┘
```

On phones everything stacks into one column and the navbar keeps only the logo and theme toggle.

The phone mockup is drawn in HTML/CSS from the app's home screen (there are no screenshots in the repo). Real
screenshots can replace it later.

### Store tiles

- Custom tiles with the Apple and Google Play logos and the words "Coming soon". The official store badges are
  meant to link to a live listing and may not be altered, so they are swapped in at launch.
- They are plain elements, not links or buttons: no click, no pointer cursor, no hover lift. Screen readers hear
  "Coming soon to the App Store".

```ts
// features/store-availability/data/stores.ts
export const stores = [
  { id: 'ios', name: 'App Store', url: null },      // add the URL at launch
  { id: 'android', name: 'Google Play', url: null },
];
```

### Animation

| Where | Motion |
| --- | --- |
| Hero load | Staggered fade-up of badge, headline, text, tiles |
| Bolt logo | Glow pulse and flickering electric arcs |
| Phone mockup | Gentle float; a rider dot travels along a route |
| "Coming soon" dot | Soft ripple |
| Sections | Reveal once as they scroll into view |
| Cards | Slight lift on hover (not on the store tiles) |

All motion stops for visitors who have "reduce motion" turned on.

### Content rules

Planned, shown as coming soon: shopping, food orders, groceries, drugs and subscriptions.

Claims come from the app: Uyo, several drop-offs per order, price shown before payment, Paystack, live rider
tracking, Groceries and Drugs coming later.

Left off unless you confirm them: prices, delivery-time promises, launch date, and phone or social contacts
(the numbers in the app's mock data are placeholders).

## 6. Quality targets

- Lighthouse 90+ for performance, accessibility, best practices and SEO.
- WCAG AA contrast, keyboard friendly, correct heading order.
- Page title, description, social share image, favicon from the app icon.

## 7. Features and approval gates

Built one at a time. After each, you review it in the browser and approve before the next starts.

| # | Feature | What you will see | Approval |
| --- | --- | --- | --- |
| 1 | **Foundation**: project setup, folders, theme, light/dark, global styles | A themed blank page with a working theme toggle | ✅ |
| 2 | **Brand and layout**: logo, navbar, footer, backdrop | The page frame in both themes | ✅ |
| 3 | **Store availability**: the two "coming soon" tiles | Non-clickable App Store and Google Play tiles | ✅ |
| 4 | **Hero**: headline, coming-soon badge, phone mockup, animation | The complete first screen | ✅ |
| 5 | **App features** | Feature cards with scroll reveal | ✅ |
| 6 | **How it works** | Three animated steps | 🔍 In review |
| 7 | **Services** | Proposed to drop: now shown under App features as "More on the way" | ⬜ |
| 8 | **Launch panel** | Closing call-out | ⬜ |
| 9 | **Polish and release**: 404, SEO, accessibility, performance, tests, README, deploy config | Production build ready | ⬜ |

## 8. Decisions for you

The plan assumes the answer in the second column. Change any of them.

| Question | Assumed |
| --- | --- |
| Which logo leads? | The Light Express bolt; Limelight Couriers in the footer |
| Use the tagline "…relax, we dey bring am quick"? | Yes, in the hero |
| Show prices or delivery times? | No |
| Contact links (WhatsApp, Instagram, email)? | None until you send real ones |
| Privacy and terms pages? | Not now. Both app stores will ask for a privacy policy web address before launch, so they can be added here once you have the text |
