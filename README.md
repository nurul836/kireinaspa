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

For a local GitHub Pages build, set `DEPLOY_TARGET=github-pages`, `PAGES_BASE=/repository-name/` and `SITE_URL=https://account.github.io/repository-name` in the process environment. The workflow sets these explicitly. The Vite development server runs at /. The demo ships with noindex.

## Hostinger production build

Use **npm run build** and publish **dist**. With no environment variables, the build now uses `/` for assets and React Router's browser basename. It generates real HTML entry files for the known routes and a `.htaccess` SPA fallback for Apache/LiteSpeed. Deploy the contents of `dist`, including `.htaccess`, at the document root. Missing files under assets, images and api are excluded from the SPA fallback so a missing JavaScript file cannot return HTML.

`SITE_URL` optionally overrides the metadata origin; it does not configure a domain or DNS. The default metadata URL is the supplied Hostinger preview URL. `PAGES_BASE` is optional and should be `/` on Hostinger. GitHub Actions explicitly selects `DEPLOY_TARGET=github-pages` and retains hash routing and its repository prefix, including support for GitHub Pages custom domains. The workflow checks both build targets before publishing only the GitHub Pages artifact.

The shared resolver in `scripts/deployment.mjs` keeps Vite, page generation and asset checks consistent. Test it with `node --test tests/deployment.test.mjs`; run `npm run check` after building with the same environment. `npm run preview -- --host 127.0.0.1` tests the actual production `dist` folder.

This deployment-path fix does not set `VITE_HOSTINGER` or enable PHP email delivery. The existing email-draft flow stays active unless the separately configured contact integration is explicitly enabled. The legacy `build:hostinger` script remains available for that separately configured PHP deployment. No domain, DNS, email, Shopify or Fresha settings are changed.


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

The original logo is the client-supplied AVIF. The professional treatment photographs are illustrative and are labelled on the site. Pexels sources include the [hero treatment](https://www.pexels.com/photo/a-woman-having-a-facial-treatment-6663574/), [facial care](https://www.pexels.com/photo/woman-getting-mask-on-massage-in-spa-5240805/), [skin therapy](https://www.pexels.com/photo/woman-getting-facial-nourishing-mask-by-beautician-at-spa-salon-5069465/), [massage](https://www.pexels.com/photo/woman-doing-body-massage-6186768/), [spa experience](https://www.pexels.com/photo/close-up-shot-of-a-person-doing-a-massage-9146370/), [gift vouchers](https://www.pexels.com/photo/woman-relaxation-treatment-candles-6560270/) and [brows](https://www.pexels.com/photo/crop-visagiste-painting-eyebrows-of-client-6953617/). Retained concept assets are credited to [Unsplash](https://unsplash.com/license).

The homepage carousel also uses licensed Pexels photos for [wellness](https://www.pexels.com/photo/selective-focus-photo-of-smiling-woman-in-white-towel-lying-on-massage-bed-3757949/), [skincare](https://www.pexels.com/photo/close-up-of-brown-beauty-product-bottles-8709603/) and [gift wrapping](https://www.pexels.com/photo/presents-on-a-beige-background-5485173/).

The updated carousel uses the client-provided lounge and treatment-room photographs, the wellness photograph above, and [spa skincare by Alesia Kozik](https://www.pexels.com/photo/pump-bottle-beside-towels-7796980/). The new skincare and treatment-room hero assets are optimized WebP exports at 800px and 1920px; original source dimensions are 4500×3000 and 3494×2620 respectively. Existing gift imagery remains in the gift voucher section.

The shop shows a curated, locally stored product snapshot from the [official Kireina Shopify catalogue](https://store.kireinaspa.co.nz/products.json?limit=250), checked on 3 December 2026. Each card links to its original product page for the latest price, availability and checkout.

## Owner approval before launch

- Approve the brand logo, Taryn’s original portrait and any team photographs. The supplied, unmodified AVIF logo is in use. The founder portrait remains unset.
- Confirm Reform Fitness access, hours and the current team. The source homepage also contains a Diamond Day Spa address. Its location and contact pages retain legacy Jackson Street details.
- Confirm the remaining Fresha services against the live calendar. Indexed Fresha listings show a different Pure Fiji Indulgence price and time, a different Deep Tissue price, and a separate Brow Shape price. The selector lists De-Stress at 105 minutes and standalone hydrodermabrasion at 50 minutes. Confirm both conflicting sauna combination prices.
- Confirm the Google review URL and current figures, seasonal offers and review reuse. The Shopify link redirected to the live custom storefront. The Givealittle campaign was marked closed.
- Approve the privacy and terms drafts, current cancellation and arrival rules, and the enquiry service before accepting submissions on-site.
