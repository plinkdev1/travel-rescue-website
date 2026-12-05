<div align="center">

<img src="./docs/brand/readme-banner.jpg" alt="Travel Rescue — One storefront, two brands" width="100%" />

# Travel Rescue · Marketing website

**A commerce-theme website: kits, how it works, partners, cities, story, FAQ and legal — built once, branded twice.**

![status](https://img.shields.io/badge/status-proof%20of%20concept-FF5A1F)
![role](https://img.shields.io/badge/role-Vite%20%C2%B7%20two%20editions-6B6862)
![backend tests](https://img.shields.io/badge/backend%20tests-279%20tests-1E8A5F)

<a href="#the-idea-in-one-minute">The idea</a> · <a href="#what-this-repository-is">This repository</a> · <a href="#the-platform">The platform</a> · <a href="#where-it-stands">Where it stands</a> · <a href="#ownership">Ownership</a>

</div>

> [!TIP]
> ### Try it — no setup, no account
>
> | On | Download |
> |---|---|
> | **Windows 10/11** | [Travel Rescue Sandbox for Windows](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/Travel-Rescue-Sandbox-Windows.zip) |
> | **Mac (Apple silicon, M1–M4)** | [Travel Rescue Sandbox for Apple silicon](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/Travel-Rescue-Sandbox-Mac-Apple-silicon.zip) |
> | **Mac (Intel)** | [Travel Rescue Sandbox for Intel Macs](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/Travel-Rescue-Sandbox-Mac-Intel.zip) |
> | **Android phone** | [Traveller app](https://github.com/plinkdev1/travel-rescue-customer/raw/main/downloads/travel-rescue-traveller.apk) |
>
> <details><summary><b>How to try it</b> (two minutes)</summary>
>
> **On a computer**
> 1. Download the sandbox for your computer and unzip it.
> 2. Open **Travel Rescue Sandbox** — on Windows the `.exe` inside the folder (if SmartScreen appears: *More info → Run anyway*); on a Mac, right-click the app → *Open* the first time. These test builds aren't code-signed — signing needs paid Apple and Microsoft certificates, which a proof of concept doesn't carry; the software is the same either way.
> 3. A launcher opens with every prototype — the traveller app, the rescue-point, courier and servicer apps, the admin console, the website, the operations console and the operator toolkit — each running on this computer against its own backend with sample data. Nothing leaves the machine.
> 4. Open any app and press **Try the demo** on its sign-in screen. *Reset sample data* in the launcher starts over.
>
> **On an Android phone**
> 1. Keep the sandbox running on your computer.
> 2. Download the app to the phone and install it (Android asks to allow installs from that source the first time).
> 3. Put the phone on the same Wi-Fi as the computer.
> 4. On the app's sign-in screen tap **Backend: … · Change** and enter the address the launcher shows.
> 5. Press **Try the demo**.
>
> A proof of concept: cities, prices, reviews and brands are samples; payments are simulated.
> </details>

> [!NOTE]
> **This is a proof of concept**, built end to end by one developer to show product and
> engineering range: 8 apps on one real-time backend, white-label from day one, in
> two brand editions. It is not a launched company. Cities, prices, reviews and brands on
> screen are samples; payments are simulated.

## The idea in one minute

**The problem.** Millions of bags go astray every year, and the traveller standing at an
empty carousel has the same problem every time: nothing to wear tonight, nothing to brush
their teeth with, and a day of shopping ahead of them. The cause varies — the airline lost
it, it was stolen while they looked the other way, it went over the side of a boat — the
moment doesn't.

**The answer.** A sealed, ready-packed rescue kit — clothes in their size, new toiletries,
a charger, a bag — waiting at a café, hotel or locker nearby, or delivered, in about twenty
minutes. When the luggage turns up, they reseal the kit and drop it at any point and the
deposit comes back. Or they keep it and pay its full value. Nobody has to decide at the
worst moment of their trip.

**Why it can work.** Brands pay for a place in the kits, tier by tier — a captive,
high-intent customer opening their product at exactly the moment they need it. And the hard
part, a network of lockers and partner shops in every city, already exists: a luggage-storage
network could carry the kits on shelves it already has, for the same travellers.

## What this repository is

The Travel Rescue marketing website. It follows the conventions of a modern commerce theme —
a hero carousel with a spinning offer badge, showroom kit cards, a product shelf, a kit page
with a sticky booking bar, quick view, a booking drawer — adapted to a product that is rented,
sealed and returned rather than bought.

Everything that makes it Travel Rescue — signal orange on warm paper, wide Archivo type, the
lifebuoy mark, the offer code, the copy — sits in one brand file,
[`src/brands/travelRescue.ts`](./src/brands/travelRescue.ts). The Rebound website is generated
from this one with Rebound's brand file, in
[rebound-ecosystem-bundle](https://github.com/plinkdev1/rebound-ecosystem-bundle).

## Screens

| Home | Four kit tiers |
|:---:|:---:|
| <img src="./docs/screenshots/01-home.png" width="420" alt="Home page with hero carousel and spinning offer badge" /> | <img src="./docs/screenshots/02-kit-cards.png" width="420" alt="Four showroom cards: Essentials, Comfort, Premium, Luxury" /> |
| **Every kit, item by item** | **Kit page** |
| <img src="./docs/screenshots/03-kit-shelf.png" width="420" alt="Product shelf with four kits" /> | <img src="./docs/screenshots/04-kit-page.png" width="420" alt="Luxury Kit page with gallery and booking" /> |

| Phone · home | Phone · terms of rental |
|:---:|:---:|
| <img src="./docs/screenshots/07-phone-home.png" width="230" alt="Home page on a phone" /> | <img src="./docs/screenshots/09-phone-legal.png" width="230" alt="Terms of rental on a phone" /> |

## What is in it

- **Pages:** home, a page per kit (Essentials, Comfort, Premium, Luxury), how it works, partners,
  cities, story, contact, FAQ, account, privacy, terms of rental, cookies, and a 404.
- **Motion:** hero crossfade with a slow zoom, counter-running outlined marquees, a spinning
  offer badge set in a cut-out of the hero photo, a shelf that advances on its own and pauses
  under the pointer, words that fill in as you scroll, drifting photos on a dark band.
  With *reduce motion* on, the big movements stop and the ambient loops slow down.
- **Imagery:** every photo, product shot and 3D icon was generated for this project in Figma —
  no stock, no third-party brand. Payment marks in the footer are the schemes' own (licences in
  [`public/pay/LICENSES.md`](./public/pay/LICENSES.md)).
- **Checked:** no sideways overflow at 320, 360, 375, 390, 414 or 430 px on any page, no console errors, keyboard focus kept inside dialogs, every control labelled.

## Run it

```bash
npm install
npm run dev               # http://localhost:5173
npm run build             # → dist/
npm run typecheck
```

The build is a single `index.html` with its images beside it, so it opens straight from disk
— no server needed to review it.

Where things live: brand files in [`src/brands/`](./src/brands), copy and kit data in
[`src/content.ts`](./src/content.ts), shared UI in [`src/ui/`](./src/ui), page sections in
[`src/sections/`](./src/sections), the design brief in [`docs/DESIGN-BRIEF.md`](./docs/DESIGN-BRIEF.md).

## The platform

One Convex backend, owned by [travel-rescue-customer](https://github.com/plinkdev1/travel-rescue-customer), and the
apps around it. Each app is its own repository and talks to the backend through one typed
API file generated from the backend (261 public functions).

| Repository | For | Built with | What it does |
|---|---|---|---|
| [travel-rescue-customer](https://github.com/plinkdev1/travel-rescue-customer) | Travellers | Expo (iOS · Android · web) | customer app + backend |
| [travel-rescue-partner](https://github.com/plinkdev1/travel-rescue-partner) | Rescue points: spot owners, agents, hosts | Expo (mobile) | rescue points |
| [travel-rescue-driver](https://github.com/plinkdev1/travel-rescue-driver) | Couriers | Expo (mobile) | delivery and returns |
| [travel-rescue-servicer](https://github.com/plinkdev1/travel-rescue-servicer) | Service partners | Expo (mobile) | inspection and refurbishment |
| [travel-rescue-admin](https://github.com/plinkdev1/travel-rescue-admin) | Operators and brand partners | Next.js (web) | Admin and brand console |
| [travel-rescue-internal-ops](https://github.com/plinkdev1/travel-rescue-internal-ops) | Platform staff | Vite (web) | Internal operations console |
| [travel-rescue-operator-toolkit](https://github.com/plinkdev1/travel-rescue-operator-toolkit) | New operators | Vite (web) | Operator toolkit |
| **travel-rescue-website** (this repo) | Visitors | Vite (web) | two editions |

The same apps ship as a second brand, **Rebound**, in
[rebound-ecosystem-bundle](https://github.com/plinkdev1/rebound-ecosystem-bundle); everything visual comes from the
tenant's theme, so a new edition is configuration, not a fork. The whole family, with a
screenshot tour of every surface, is in [travel-rescue-ecosystem](https://github.com/plinkdev1/travel-rescue-ecosystem).

## Where it stands

What is verified:

- The backend's 279 tests in 58 files run in memory with `convex-test`, and the type
  checker passes in every app.
- Real browser journeys drive the customer, partner, driver, servicer and admin apps against a
  local backend: sign in, invitations, hand-overs, deliveries, inspections, money actions.
- Sign-in is real (Convex Auth): every function finds the caller from the session, never from
  an argument; each app has its own sign-in; staff join by invitation only.

What is not done yet, on purpose and in writing ([audit](https://github.com/plinkdev1/travel-rescue-customer/blob/main/docs/AUDIT-2026-11.md)):

- **Payments are simulated.** Stripe Connect is the proposed provider, pending the owner's
  decision; exactly one provider is ever active per operator.
- **Third-party keys are obfuscated, not encrypted**, in the Integrations table. Real
  encryption comes before any real key is stored.
- Tenant separation and money handling are being hardened in the order the audit sets.

## Ownership

© 2026 [plinkdev1](https://github.com/plinkdev1). All rights reserved. Shared for evaluation as a proof of concept;
no licence to use, copy or deploy it is granted without written permission. Brand names inside
the kits are fictional stand-ins. Payment-scheme and other third-party marks belong to their
owners and appear only to show accepted payment methods.
