# Kireina Beauty & Spa

Local website redesign for Kireina Beauty & Spa in Petone. All generated pages include `noindex, follow`. This workspace has no production deployment.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
npm run build
npm run check
npm run preview
```

## Deploy to GitHub Pages

1. Extract the source ZIP and commit its contents at the root of your repository, including the hidden `.github` directory and the lockfile.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the source.
3. Push to the default branch or run **Deploy to GitHub Pages** from Actions on that branch.

The workflow reads the published URL and base path from GitHub Pages, type-checks and builds the project, checks the built assets, and deploys `dist`. The same workflow supports repository sites, user or organisation sites, and configured custom domains. React Router uses hash URLs such as `/repository-name/#/treatments`, so refreshing a treatment page loads the same app entry point. The sitemap lists the site entry point.

For a local deployment-style build, set `PAGES_BASE=/repository-name/` and `SITE_URL=https://account.github.io/repository-name` in the process environment. Production builds default to the Kireina GitHub Pages URL and its /kireinaspa/ asset prefix. The Vite development server runs at /. Keep publication subject to owner approval. The demo ships with noindex.


## Content and integrations

`src/config.ts` contains location, hours, contact details, purchasing links and approved portrait/fundraiser settings. `src/menu.txt` holds the original treatment menu and independently verified Fresha listing fields. Each row has name, original NZD price, minutes, description, optional Fresha listing status, optional Fresha price and optional Fresha duration. A blank price or time displays a prompt to confirm. The original pricing and Fresha values can differ. The provider is authoritative for live availability and appointment terms. The public booking selector was checked on 3 December 2026. Where an original listing could be confidently matched, its Fresha price and duration are recorded alongside the original values. This is a menu snapshot, so specific time slots must be checked in Fresha.

The enquiry form validates locally, checks a honeypot and prepares a mail draft. The customer sends it from their email app. Before enabling direct form submission, connect an owner-authorised endpoint with server-side validation, rate limiting and an approved privacy notice. Update the on-site privacy draft to reflect the resulting data flows.

## Source audit

| Content | Source |
| --- | --- |
| Relocation, phone numbers, booking/voucher/shop link and spring teaser | https://www.kireinaspa.co.nz/ |
| Founder and qualifications | https://www.kireinaspa.co.nz/about |
| Original team | https://www.kireinaspa.co.nz/team-4 |
| Original menu, massage tiers, prices, package inclusions and tanning care | https://www.kireinaspa.co.nz/services |
| BioRePeel detail | https://www.kireinaspa.co.nz/about-3-2 |
| Sauna menu | https://www.kireinaspa.co.nz/about-3-1 |
| Appointment, cancellation, illness and conduct | https://www.kireinaspa.co.nz/policies |
| Original testimonials | https://www.kireinaspa.co.nz/reviews |
| Original street access and parking, superseded for temporary appointments | https://www.kireinaspa.co.nz/about-3 |
| Published contact details and legacy address | https://www.kireinaspa.co.nz/contact |
| Product brands | https://www.kireinaspa.co.nz/copy-of-products |
| Fresha address, opening times, featured services and testimonial excerpt | https://www.fresha.com/a/kireina-beauty-spa-lower-hutt-37a-victoria-street-h2e2cmrx |
| Temporary venue address | https://www.reformfitness.co.nz/studios/petone |
| Fundraiser status and Instagram link | https://givealittle.co.nz/cause/our-salon-needs-your-support |
| Google 4.9 rating and 166 reviews | Supplied business listing figures |

Editorial photographs are concept images under the [Unsplash licence](https://unsplash.com/license). Asset sources are [hero](https://images.unsplash.com/photo-1540555700478-4be289fbecef), [facial](https://images.unsplash.com/photo-1570172619644-dfd03ed5d881), [massage](https://images.unsplash.com/photo-1544161515-4ab6ce6db874) [skincare](https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b), [sauna](https://unsplash.com/photos/a-wooden-sauna-overlooks-a-forest-view-xY6H6qv6HmI) and [makeup](https://unsplash.com/photos/a-close-up-of-three-makeup-brushes-on-a-table-W69XtU15eRM).

## Owner approval before launch

- Approve the brand logo, Taryn’s original portrait and any team photographs. The demo uses a typographic wordmark and leaves the portrait unset.
- Confirm Reform Fitness access, hours and the current team. The source homepage also contains a Diamond Day Spa address. Its location and contact pages retain legacy Jackson Street details.
- Confirm the remaining Fresha services against the live calendar. Indexed Fresha listings show a different Pure Fiji Indulgence price and time, a different Deep Tissue price, and a separate Brow Shape price. The selector lists De-Stress at 105 minutes and standalone hydrodermabrasion at 50 minutes. Confirm both conflicting sauna combination prices.
- Confirm the Google review URL and current figures, seasonal offers and review reuse. The Shopify link redirected to the live custom storefront. The Givealittle campaign was marked closed.
- Approve the privacy and terms drafts, current cancellation and arrival rules, and the enquiry service before accepting submissions on-site.
