# Satyam Tours & Travels — Next.js website

A responsive multi-page travel website starter built with Next.js App Router, Tailwind CSS, Framer Motion and Lucide icons.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Routes included

- `/` — Homepage with hero, review links, featured package, packages, destinations, video-review slots, CTA and FAQ
- `/packages` — Package listing
- `/packages/[slug]` — Individual package pages
- `/kashmir-yatra` — Kashmir and Katra circuit
- `/destinations` — Destination directory
- `/itinerary` — 7-day sample itinerary
- `/fleet` — Transport/fleet information
- `/concierge` — Katra concierge enquiry page
- `/about` — Company information
- `/contact` — Enquiry form that opens WhatsApp with a prefilled message

## Important launch checklist

The supplied original Netlify site could not be fetched during this build. The starter includes business information already identified in the project brief, but it does **not** pretend unverified facts are confirmed.

1. Open `lib/content.ts` and replace the phone, email, WhatsApp number and social URLs with the verified business details.
2. Confirm the exact package names, durations, day-wise itineraries, hotel details, inclusions, exclusions and prices. Current prices are intentionally not fabricated.
3. Replace the Google and Justdial review URLs with the exact verified business listing URLs. Only display the real rating and real review excerpts after checking them.
4. Add customer-approved video testimonial URLs and poster images in `components/sections.tsx`.
5. Add the actual fleet list, vehicle photos and capacities in `app/fleet/page.tsx`.
6. Confirm the company description, address, registration details and operating history in `app/about/page.tsx`.
7. Review pilgrimage-related wording and only advertise services the business is authorised and able to provide.
8. Replace sample destination photography with licensed business photos where available.

## Content editing

Most package and destination content lives in `lib/content.ts`. Add or edit packages there; package detail routes are generated from the `packages` array.

## Design notes

- Palette: midnight navy, orange, white and soft grey
- Separate page routes in the header (no in-page anchor navigation)
- Framer Motion reveal transitions with reduced-motion support
- Responsive mobile navigation
- WhatsApp floating contact shortcut
- Unsplash remote images are used as temporary visual assets; replace with approved travel photography before production.

## Banner animations
Each banner has its own animation, defined in `components/banner-fx.tsx` (CSS keyframes in `app/globals.css`, section "BANNER FX").
Change one by editing the `effect` prop on `<PageHero effect="...">`.
Options: `snow`, `leaves`, `fireflies`, `birds`, `boat`, `road`, `mist`, `plane`, `diyas` (home uses `home`: flying lanterns + shikara).
Animations are hidden automatically for visitors with "reduce motion" enabled.
