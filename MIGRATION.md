# Kireina Beauty & Spa migration report

Audit completed 6 December 2026. The source Wix sitemap exposed 11 pages. The React site also retains its existing category, package, booking, voucher, offer, FAQ, privacy and terms routes. The release includes 28 page and category routes and 102 treatment detail routes, including the not-found page.

## Page and navigation audit

| Wix sitemap or integration | React destination | Migration result |
| --- | --- | --- |
| Home `/` | `/` | Relocation notice, booking and revised hero retained |
| About `/about` | `/about/` | Founder history and published qualifications retained |
| Our Team `/team-4` | `/team/` | Team profiles retained and old path redirected |
| Reviews `/reviews` | `/reviews/` | Attribution retained. Historical Google figure supplied in the business listing |
| Services `/services` | `/treatments/` | 13 categories, including packs and add-ons, with dedicated routes and filters |
| BioRePeel `/about-3-2` | `/biorepeel/` | Treatment, package cross-reference and care guidance retained |
| Infrared Sauna `/about-3-1` | `/infrared-sauna/` | Session and bundle information retained, availability and conflicts flagged |
| Products `/copy-of-products` | `/shop/` | Local product catalogue and direct Shopify links |
| Location `/about-3` | `/contact/` | Reform Fitness address, Fresha hours and map |
| Contact `/contact` | `/contact/` | Contact details and independent Hostinger contact form |
| Policies `/policies` | `/cancellation-policy/` | Appointment, cancellation, illness and conduct copy retained |
| Gift Vouchers and Book Now | Fresha | Both primary and both legacy integration URLs returned HTTP 200 |

Source pages were discovered from the [Wix sitemap](https://www.kireinaspa.co.nz/pages-sitemap.xml) and navigational links on the [original site](https://www.kireinaspa.co.nz/). The source is included here for audit purposes. Public React pages do not depend on it. The spring promotion in the original navigation pointed to a coming-soon teaser, and the React offers page links to current options in Fresha.

## Treatments and storefront

- **102 treatments and packages** retained from the original catalogue. **70 catalogue rows** matched a public Fresha listing. The remaining **32** are flagged for availability confirmation at the temporary location. Inclusion in a Fresha listing is separate from an available appointment slot. The site displays original prices alongside differing Fresha prices or durations where found.
- Confirm the current treatment availability and remaining missing data with the owner, especially standalone sauna sessions and historical packages, makeup, and other services missing from the public Fresha selector. The old sauna page showed conflicting NZ$110/120 full-length and NZ$70/80 express bundle prices. Those amounts remain unconfirmed.
- Confirm the current temporary venue, stairs and arrival arrangements. Fresha lists Reform Fitness at 37A Victoria Street. The former site also displayed Diamond Day Spa and the historic Jackson Street premises. Confirm the current staff roster, policy wording, and Google listing figures before cutover.
- **280 products** retrieved across two public Shopify product pages and **38 collections** retrieved from the storefront. Collection memberships were read from their public product feeds. All product and collection URLs matched Shopify's published sitemaps after URL encoding. All 280 product images are included as local WebP files. The React site displays no stock levels or prices. Shopify provides the current values and manages accounts, checkout, shipping and payments.
- No service-specific booking links were established from the public sources, so the verified general Fresha booking address is used. The Fresha account and Shopify store were not changed.

[Fresha booking](https://www.fresha.com/book-now/kireina-spa-u8r1idff/all-offer?pId=2849841&share=true) · [Fresha vouchers](https://www.fresha.com/book-now/kireina-spa-u8r1idff/gift-cards?share=true&pId=2849841) · [Shopify sitemap](https://store.kireinaspa.co.nz/sitemap.xml)

## Hostinger staging and cutover

1. Run `npm ci` and `npm run build:hostinger`, then deploy the contents of `dist` to the Hostinger staging document root. Include the hidden `.htaccess` file. Use PHP 8.2 or later with `mbstring` and a working PHP mail transport. Stay in noindex mode for staging.
2. Copy `deploy/hostinger/contact.config.example.php` as `kireina-contact.php` one level above `public_html`. Set the approved sender, recipient, exact allowed origins and a randomly generated secret of at least 32 bytes. Restrict filesystem permissions and give PHP permission to maintain the rate-limit file in that directory. Run an end-to-end delivery test with the approved sender. The PHP endpoint was tested against a local SMTP fixture. Production mailbox delivery requires Hostinger configuration. GitHub Pages retains its email-draft contact flow because it serves static files.
3. Verify staging, including HTTPS, booking, voucher checkout links, Shopify, and redirects. The Hostinger build uses clean route paths with page-specific metadata, a sitemap, and permanent redirects for all seven old Wix paths that changed. Routes already on matching paths keep their existing location. For the approved public release, build with `KIREINA_INDEXABLE=true` in the environment to enable indexing.
4. At the authorized cutover, update only the apex and `www` website records as agreed with the owner. Record the existing values for rollback. Keep Shopify's `store` subdomain and the MX, SPF, DKIM, DMARC and nameserver records unchanged. Recheck the main and www website, Shopify checkout, inbound and outbound email, Fresha links, and redirects before cancelling Wix.
5. Review the privacy and terms drafts and verify consent, data retention and access arrangements before public launch.

No production DNS or hosting settings were changed. Wix is still live. [Hostinger .htaccess guidance](https://www.hostinger.com/support/1583307-how-to-create-an-htaccess-file-at-hostinger/)
