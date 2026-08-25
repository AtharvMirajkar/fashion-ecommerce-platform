# VANZA Fashion — Premium Frontend V7

Frontend-only premium fashion e-commerce prototype built with Next.js, React, TypeScript and Lucide.

## V7 fixes
- Fixed route crashes caused by interactive forms being rendered as Server Components (`Track Order`, `Contact`, `Login`, `Register`).
- Added an infinite horizontal fashion marquee to the homepage.
- Reworked the hero layout to prevent text clipping and image/content overlap across desktop and mobile.
- Fixed Shopping Bag grid so product text, quantity and totals never overlap product imagery.
- Improved admin content spacing and reduced excessive page padding.
- Improved admin search fields, filters and all form controls with consistent padding and focus states.
- Added centralized brand + SEO configuration in `src/lib-brand.ts`.
- Added global metadata, Open Graph/Twitter metadata and Organization/WebSite JSON-LD in `src/app/layout.tsx`.
- Kept all brand/site values configurable from one shared configuration object.
- Added reduced-motion handling for the marquee.

## Run

```bash
npm install
npm run dev
```

## Brand configuration

Edit `src/lib-brand.ts` to update:
- Brand name / short name
- Tagline / descriptor
- Support email and phone
- Free shipping threshold
- Site URL
- SEO description and keywords
- Currency / year

The storefront and global SEO metadata consume these values so a future rebrand can be handled from one place.

## Backend status

No backend is connected yet. Cart and wishlist remain frontend/localStorage functionality, as requested. The next phase can connect the existing UI to MongoDB, APIs, authentication, inventory, CMS and payments without redesigning the storefront.

## V8 frontend refinement
- Full viewport desktop hero sized to the visible viewport below announcement/header.
- Hero imagery is separated into non-overlapping editorial panels.
- Sticky glass-like header while scrolling.
- Marquee is contained so it never creates horizontal page scrolling.
- Added lightweight page-load and hover motion with reduced-motion support.
- Increased footer readability.
- Updated hero imagery and maintained SafeImage fallbacks.
