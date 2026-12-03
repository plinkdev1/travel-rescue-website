# Website design brief — Travel Rescue and Rebound

The owner chose a modern commerce-theme style as the reference (a bicycle-shop theme: wide
display type, big rounded image panels, motion everywhere, product shelves). We take its **patterns**,
never its assets, copy or names. Our product is a set of rentable kits, so the "shop" patterns map
naturally: a kit is a product, a size is a variant, a rescue point is a store location.

## Visual language

| Element | Rule |
|---|---|
| Canvas | Off-white page (`--paper`), white rounded "sheets" that slide over each other between sections (top radius 48px), one dark sheet for reviews and the social wall. |
| Panels | Large images in rounded panels (radius 28px), never edge to edge on desktop; full-bleed only for the video-like story band. |
| Type | Display: a wide, heavy grotesk, uppercase in the hero, title case elsewhere. Body: a neutral grotesk at 15–17px. Labels: small, mono for codes and prices. |
| Buttons | Pills. Primary filled ink (or brand), secondary outlined with an arrow ↘. Icon buttons are 44px circles. |
| Cards | Product cards on light grey, brand line + name + price on top, image centered, size chips at the bottom; quick-view and add icons appear on hover (always visible on touch). |
| Colour | Each brand has one accent (Travel Rescue: signal orange; Rebound: indigo). Accent is used sparingly: announcement bar, focus, small tags. |

## Motion

All motion stops under `prefers-reduced-motion`.

- Hero: crossfading image carousel with a slow zoom; a circular rotating badge sits in a notch cut out of the image panel.
- Outlined marquee text between sections, scrolling continuously.
- Section reveal: content rises 24px and fades in once, as it enters the viewport.
- Statement paragraph: words go from grey to ink as the reader scrolls past.
- Floating-image section: small images drift with scroll (parallax) around a centered headline.
- Social wall: tilted cards in an endless horizontal strip, pausing on hover.
- Size picker: switching the size swaps the product image and the giant background word with a slide.
- Header hides while scrolling down and returns on scroll up; back-to-top button appears after one screen.

## Overlays

- Side menu (left drawer) with the pages, language and city at the bottom.
- Quick-view modal for a kit (gallery, sizes, what's inside, book).
- Newsletter modal: appears once, after 20 seconds or at the end of the page, never again once closed.
- City picker, search overlay.
- Sticky booking bar on the kit page.

## Pages

| Page | Content |
|---|---|
| Home | Announcement bar · header · hero carousel · marquee · three kit cards with pop-up product · featured kits shelf · floating-images band · contents chips + statement · pickup / delivery promo cards · how-it-works slider with glass panel · size picker · reviews · social wall · footer |
| Kit | Gallery grid, title, price per day, deposit, size chips, quantity, book button, pickup availability; specification tabs with cards and an annotated photo; "what's inside" list; sticky bar |
| How it works | Steps, custody and seal explained, deposit and returns |
| Partners | Cafés, hotels, hosts, lockers, drivers, servicers — earnings and sign-up |
| Cities | Cities by region with status |
| Our story | Mission, team, numbers |
| Contact | Info tiles, form |
| FAQ | Hero, accordion beside a portrait, service promises row |

## Two editions, one code base

`VITE_BRAND=travel-rescue` (default) or `rebound` picks a brand file in `src/brands/`: name,
logo, colours, fonts and every line of copy. Nothing else differs. Imagery is brand-neutral
(charcoal bags, no logos) so both editions share it; the brand appears through colour and type.

## Accessibility and quality bar

Keyboard-reachable everything, visible focus, real buttons and links, alt text on every image,
modals that trap focus and close on Escape, AA contrast, and layouts checked at 375, 768 and 1440px.
