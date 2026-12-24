# Luma Pediatrics

Public website for Luma Pediatrics, deployed to GitHub Pages at **https://www.lumapediatrics.com**.

## Stack

- **[Astro 7](https://astro.build/)** — static site generator
- **[Tailwind CSS v4](https://tailwindcss.com/)** — styling
- **[Decap CMS](https://decapcms.org/)** — visual content editor at `/admin` (added in a later phase)
- **[Lucide](https://lucide.dev/)** icons via `astro-icon`
- **Cormorant Garamond** (display) + **Plus Jakarta Sans** (body) self-hosted via `@fontsource`
- **GitHub Pages** — hosting (free, HTTPS via Let's Encrypt, custom domain)
- **GitHub Actions** — CI/CD (added in a later phase)

## Local development

Use Node.js 22.22.0 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview production build locally
npm run check    # type + content checks
npm run check:seo # verify GA4, schema, NAP, social metadata, sitemap, and robots after a build
```

## Dedicated service pages and launch controls

`/services/` remains the complete Services hub. Newborn Care, Well-Child Visits,
and the Free Meet & Greet have dedicated pages using `ServicePageLayout`,
`ServiceProvider`, and `ServiceFaq`. Existing Services anchors remain valid.

This local announcement draft says **Opening November 30, 2026** and enables
advance medical booking. It is not an announcement that the clinic is already
open, and it must not be published until the checks below are completed.

`src/site.config.ts` contains the announced date and one shared Phreesia URL:
`https://phreesia.me/LumaPediatricsSelfScheduling`. The practice confirmed this
portal supports **newborn, behavioral, sick, and well-child checks**, with
clinical appointments from **November 30, 2026**. Sports physicals, telehealth,
and Meet & Greet remain call/text inquiries rather than portal booking promises.
`appointmentScheduling`,
`newbornScheduling`, and `wellChildScheduling` retain explicit, independent
enable flags. Dates never activate booking, operating hours, or clinical care.
The November 16 scheduling targets remain internal and are not announcements.
Invalid enabled URLs fail explicitly. This website adds no intake forms,
clinical-flow tracking, or advertising pixels; patient information belongs in
the practice-approved Phreesia workflow, not email, SMS, or the updates form.

### Booking links by marketing source

`src/data/bookingChannels.ts` holds one booking destination per source. The
portal drops UTM tags, so completed bookings can only be counted by source when
each source has its own portal link. An empty URL uses the shared website link.

| Source | Recognized by |
| --- | --- |
| `google_ads` | Google's ad click ID (auto-tagging), or `utm_source=google&utm_medium=cpc` |
| `google_business_profile` | `utm_source=google_business_profile` |
| `heb_kiosk` | The `/heb/` page (the printed QR code opens `/heb`) |
| `website` | Everything else |

The label lasts for the browser tab, and is sent to GA4 as `booking_source` on
`appointment_click` and `contact_action`. `/book/` forwards straight to booking,
for listings that need a direct link:
`https://www.lumapediatrics.com/book/?utm_source=google_business_profile`.

### Required before publishing the opening announcement

- [ ] Confirm November 30, 2026 is still the approved opening date and the
  clinic, staffing, and required operational arrangements will be ready.
- [x] **Practice owner confirmed on November 1, 2026:** Phreesia offers newborn,
  behavioral, sick, and well-child checks from November 30, 2026. This is owner
  confirmation, not an automated slot audit. Only the Luma-branded welcome screen
  was inspected; no appointment was created and no patient information was entered.
- [ ] Recheck the four confirmed visit types and dates just before publication,
  plus new/returning-patient routing, provider, McKinney address, time zone, duration, capacity,
  cancellation instructions, and appointment-confirmation workflow.
- [ ] Confirm plan-specific insurance participation, published self-pay fees,
  consent/intake handling, and how families transfer records through an approved
  process. Do not send records or member IDs through website signup, email, or SMS.
- [ ] Recheck booking links on desktop and mobile, including without JavaScript;
  retain call/text choices and the nonurgent, asynchronous texting guidance.
- [ ] Confirm an owner-authorized opening-updates test reaches the intended list.
  The existing no-CORS endpoint cannot acknowledge delivery; the form reports
  “Request sent,” not confirmed signup, and analytics records an unconfirmed
  request rather than a verified lead.
- [ ] Review the opening social-sharing image and metadata, opening FAQs,
  New Patients guide, service pages, and all city pages together.
- [ ] Run the native checks below, review the diff, and explicitly approve the
  normal PR/deployment. A local build does not publish this draft.
- [ ] After publication, verify the live pages, Phreesia handoff, social previews,
  deployment/IndexNow results, and update approved external business listings.

**Separate opening-day change:** once clinical care actually begins, replace
the announcement/pre-opening/current-provider copy with approved operational
guidance, confirm real hours and after-hours arrangements, and then explicitly
enable `SITE.schema.publishOpeningHours`. No calendar date performs that switch.
The current draft deliberately keeps operational-hours schema unpublished and
does not claim current clinical availability.

The Meet & Greet deliberately remains an inquiry link, not medical booking.
Before replacing it with scheduling, confirm the clinic is open and approve a
dedicated, capacity-controlled **nonclinical** workflow, attendee policy, and
visit arrangements. Do not route it to a generic medical appointment type.

**Hospital rounding:** Dr. Tallapureddy confirmed on December 23, 2026 that she is
actively rounding on newborns at Baylor Scott & White McKinney. No delivery
attendance is promised. Review new clinical copy with her before publication.
Review the complete vaccine reference, including the corrected Hib timing at
12–15 months and planned product choices. The Hib source-check date is not
clinical approval; any future physician-review attribution must reflect an
actual confirmed review.

Run `npm run check`, `npm run test:run`, `npm run build`, and `npm run check:seo`.

## Google Maps locator

The Contact page progressively enhances its existing iframe map with Google's
Extended Component Library store locator. The standard iframe remains visible
if the JavaScript component or API key is unavailable.

For local development, create `.env.local`:

```sh
PUBLIC_GOOGLE_MAPS_API_KEY=your_browser_key
```

For GitHub Pages, add the same browser key as the repository secret
`GOOGLE_MAPS_BROWSER_API_KEY`. The workflow exposes it to Astro as
`PUBLIC_GOOGLE_MAPS_API_KEY` during the static build.

Maps JavaScript API keys are visible in browser requests by design. Restrict
the key to the production website's HTTPS referrers and to the Maps JavaScript
API. Enable additional APIs only if the locator later adds features that need
them. Never use a server-side Address Validation or web-service key in this
client-side variable.

## Analytics and search metadata

GA4 loads only in production using the measurement ID in `src/site.config.ts`.
The site records:

- standard GA4 page views
- `generate_lead` after a successful practice-updates signup
- `contact_action` with `contact_method` set to `phone`, `sms`, `email`, or
  `directions`

In GA4 Admin, mark `generate_lead` and `contact_action` as key events when they
should count as conversions.

`BaseLayout.astro` publishes linked `WebSite`, `MedicalClinic`, `Physician`, and
`WebPage` JSON-LD plus canonical, Open Graph, and Twitter metadata. The
canonical NAP/status contract is:

- Luma Pediatrics
- Legal entity: Luma Physician Group PLLC
- Organization NPI: 1689504292
- Dr. Tallapureddy's individual NPI: 1639599814
- 3801 N Central Expy, Suite 302, McKinney, TX 75071
- (469) 200-1151
- https://www.lumapediatrics.com/
- Opening November 30, 2026 (announcement draft; not yet published)

Planned office hours remain excluded from structured data until
`SITE.schema.publishOpeningHours` is explicitly enabled after opening.

After building, run `npm run check:seo` to verify GA4 hooks, structured data,
NAP wording, canonical URLs, social metadata, sitemap coverage, and
`robots.txt`.

### Search Console indexing sprint

Run:

```sh
npm run build
npm run search-console:urls
```

The command verifies and prints the priority URLs for URL Inspection. A Search
Console owner or full user must paste each URL into **URL Inspection** and
choose **Request indexing**. Submit
`https://www.lumapediatrics.com/sitemap-index.xml` once through the Sitemaps
report. Repeated requests for the same URL do not accelerate crawling.

### Search, maps and AI discovery

The crawl rules explicitly allow Googlebot, Bingbot, Applebot, OpenAI search,
Claude search/user retrieval and Perplexity. These named rules make the existing
public-crawl policy clear; the wildcard already allowed unlisted crawlers.
Training/content-use permissions remain unchanged and are separate from search
eligibility. Do not treat training access as a ranking or citation guarantee.

`/llms.txt` is generated at build time from `SITE` and the service catalog. It
includes the three dedicated service pages, current booking controls and the
provider-visibility flag, rather than maintaining a second, drifting biography.
It is an optional summary, not a special Google ranking signal or a replacement
for the public HTML, sitemap and structured data.
Scroll-reveal sections have a no-JavaScript visibility fallback. Core page
content and links are present in static HTML; discovery does not depend on
executing the animation or scheduling scripts.

**Owner-only setup before publication:**

- Verify the canonical domain in Google Search Console and Bing Webmaster
  Tools; submit the sitemap and inspect the priority URLs after they are live.
  Review Google's generative-AI inclusion settings and available performance
  reports in Search Console.
- Claim or verify the Google Business Profile, Apple Business location
  (formerly Business Connect) and Bing Places listing. Use one McKinney clinic,
  the website's exact name/address/phone and an **Opening Soon** status.
  Confirm the opening target with the practice; do not publish operating hours
  or mark the clinic open prematurely.
- Add verified listing URLs to the existing `SITE.social.googleBusiness`,
  `appleMaps` and `bingPlaces` fields so they join the linked identity schema.
  Do not invent listing URLs or create separate listings for service-area pages.
- Reconcile older healthcare-directory and NPPES information with the approved
  clinic identity. Confirm the organization NPI before requesting corrections;
  do not replace the approved website details with an unverified directory record.
  The official CMS NPPES API check on November 1, 2026 matched the configured NPI,
  legal name and clinic address, but its location telephone did not match the
  approved office number. The practice owner should correct the registry record
  and downstream listings; the website retains (469) 200-1151.
- After an approved deployment, check the existing workflow's IndexNow result,
  indexing/exclusion reports, search queries and AI referral traffic. Re-check
  snippets for stale pre-opening or scheduling claims. No URL submission or
  listing change is performed by a local build.

Official guidance checked November 1, 2026:
[Google Search and generative AI](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide),
[Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a),
[OpenAI publisher guidance](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq),
[Anthropic crawlers](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler),
[Applebot](https://support.apple.com/en-us/119829),
[Google future opening dates](https://support.google.com/business/answer/9174409),
and [Apple Opening Soon locations](https://support.apple.com/guide/business/add-a-single-location-abcb98816a34/web).

## Project structure

```
src/
├── components/    Reusable Astro components (Header, Footer, Button, ...)
├── content/       Markdown content collections (providers, services)
├── layouts/       BaseLayout.astro — HTML shell, meta, fonts, header/footer
├── pages/         Routes (index.astro, providers/[...slug].astro, ...)
└── styles/
    └── global.css  Tailwind v4 + design tokens (the design system)
public/
├── CNAME          GitHub Pages custom domain
├── favicon.svg
└── robots.txt
```

## Design system

The visual design (colors, type, spacing, components, anti-patterns) is documented in this session's
`luma-design-system.md` and codified in `src/styles/global.css` via the Tailwind v4 `@theme` block.

**Key tokens:**
- Primary (CTA / trust): `#083058` (deep brand navy)
- Secondary: `#7B8F70` (soft sage)
- Accent: `#D09830` (warm gold)
- Background: `#FBF3EE` (warm cream)
- Display: Cormorant Garamond; Body: Plus Jakarta Sans
- All buttons ≥ 44×44px, 3px focus rings, WCAG AA contrast minimum

Use `.site-container` for every page/section shell, including header and footer:
one 80rem maximum with shared 16px, 24px, and 32px responsive side gutters.
Do not add independent max-width or horizontal-padding utilities to these shells.
Reserve `.reading-width` (48rem) for long-form articles and legal pages only.
Ordinary section copy, lists, and FAQs must use the full available width of their
container or grid column, without independent text-width caps.

## Compliance notes

The five scenario photos under `public/images/scenarios/` are user-supplied,
AI-generated illustrations, not actual Luma patients, staff, or interiors.
`ScenarioPhoto.astro` provides caption-free images, WebP/JPEG delivery,
intrinsic dimensions, and a 384px display-width cap. The supplied 1800x1200
files were upscaled from 764x508 crops; do not use them as full-width banners.
Keep the real physician portrait on About only and the office gallery hidden
until actual clinic photographs are provided.

Clinical service lists lead with well-child, sick, newborn, vaccine, behavioral,
and teen care, followed by physicals and telehealth. Meet & Greet is a separate
nonclinical invitation; hospital-rounding information stays within
Newborn Care. Preserve both older Services deep-link anchors.

The fever guide's `blog-fever-care` cover is a warm-toned crop of the existing
`blog-fever.jpg` still-life asset, not a clinic or patient photograph. It includes
4:3 JPEG/WebP and 16:9/1:1 JPEG variants for article and sharing metadata.
The colds guide's `blog-colds-coughs` cover is an AI-generated bedside still life
with no people, brands, labels, or medicines, in the same 4:3, 16:9, and 1:1 set.
The antibiotics guide's `blog-antibiotics` cover is an AI-generated pediatric exam
counter still life (stethoscope, otoscope, and teddy bear) with no people, brands,
labels, or medicines, in the same 4:3, 16:9, and 1:1 set.
Future-dated parent guides (`blog-well-visits`, `blog-bedtime-routines`,
`blog-picky-eating`, `blog-constipation`, and `blog-toilet-training`) use distinct
still-life covers in the same 4:3, 16:9, and 1:1 set and publish automatically via
`isBlogPostPublished()` during scheduled morning GitHub Actions builds.

- **No PHI on this site.** The email-updates form collects only optional name, email, explicit consent, source page, and timestamps.
- **External medical booking only.** Phreesia handles appointment selection and approved intake; the static website, updates form, email, and SMS are not patient-intake or clinical-messaging channels.
- **WCAG 2.1 AA** target; Lighthouse a11y score 100.
- **State medical-advertising rules** vary; have the practice's attorney review before launch.

## Repository and deployment security

- Changes to `main` go through pull requests with the `build` check passing.
  The solo-maintainer policy does not require a separate approving reviewer.
- PR builds run Astro diagnostics, the production build, and the SEO contract
  without the Maps key. They cannot deploy to Pages. Production deployments
  remain limited to `main` and the `github-pages` environment.
- Actions are pinned to full commit SHAs. Only the deployment job receives
  Pages-write and OIDC permissions; checkout does not persist Git credentials.
- Dependabot proposes weekly npm and Actions updates. Minor/patch npm updates
  are grouped; major upgrades remain separate for review.
- Keep secret scanning, push protection, Dependabot alerts, and security updates
  enabled in repository settings. Never commit credentials or patient data.
- Protect the owner account and domain registrar with strong 2FA/passkeys and
  securely stored recovery methods. Confirm `lumapediatrics.com` is verified
  under the owner's GitHub account Settings → Pages; a DNS challenge record
  alone is not proof that verification has completed.
- Browser Maps keys are intentionally public and must be restricted in Google
  Cloud to the production HTTPS referrers and the required Maps APIs.
- The public signup remains for general practice updates only. Clinical
  messages, documents, and patient intake belong in a separately secured
  patient portal, not this website or GitHub.

## Children's dosing calculator

`/dosing-charts/#dosage-calculator` provides a browser-only product-label lookup
for children's acetaminophen (160 mg/5 mL) and ibuprofen (100 mg/5 mL).
It requires age, current weight, explicit units, and confirmation of the bottle
strength. Ages outside 2–11 and weights outside the supported chart receive
provider guidance, not extrapolated doses. Changing medicine resets strength
confirmation; changing units clears the weight; all edits clear previous results.

No age, weight, or medication selection is stored or submitted. The tool is not
patient intake or individualized prescribing. Its source references are the
manufacturer Drug Facts labels hosted by DailyMed. Source-check dates are not
represented as clinical sign-off.

Run `npm run test:run` for dose-band, unit-conversion, invalid-input and
out-of-range tests. These tests also run in the required PR build.

## Meet-and-greet scheduling investigation

GoTo's official athenaOne integration pages describe AI-receptionist appointment
booking, rescheduling, and cancellation. They do not establish that Luma can
embed a website calendar or book a prospective-family meet-and-greet without
patient demographics or registration. The referenced clinic's public scheduling
page also does not prove that specific GoTo workflow.

Before enabling a booking link, request a vendor demonstration that:

- A dedicated nonclinical Meet & Greet appointment type reads actual athenaOne
  availability and prevents double bookings.
- Prospective parents can book with minimal contact information, without child
  date of birth, insurance details, patient-portal signup, or unintended patient
  chart creation.
- The flow supports confirmations, cancellations, rescheduling, and the
  America/Chicago timezone, without triggering clinical billing.
- A public booking link/widget is supported, and required licensing, practice
  permissions, and agreements are approved.

References:
- https://www.goto.com/integrations/connect/athenaone
- https://support.goto.com/connect/help/set-up-athenaone-scheduling-ai-receptionist

No GoTo service, paid plan, Athena access, or booking endpoint was configured.

## Insurance content and logo sources

The practice-approved commercial insurance list lives in `src/data/insurance.ts`.
Keep the New Patients list, FAQ, and generated discovery summary consistent;
always retain the specific-plan/network verification notice. Listing an insurer
does not activate scheduling or guarantee coverage for every plan or service.

Logos are hosted locally under `public/images/insurance/`, without hotlinking or
altering their artwork. They identify listed insurers, not endorsements.

| Asset | Source |
| --- | --- |
| `bcbstx.svg` | BCBSTX official website header: https://www.bcbstx.com/ |
| `aetna.svg` | Aetna logo download page: https://www.aetna.com/about-us/forms/advertising-marketing-requests/confirmation-pages/download-aetna-logo.html |
| `cigna.svg` | Cigna official About Us header (Cigna Healthcare mark): https://www.cigna.com/about-us |
| `unitedhealthcare.svg` | Wikimedia Commons, `PD-textlogo`: https://commons.wikimedia.org/wiki/File:UnitedHealthcare_(logo).svg |
| `bsw-health-plan.svg` | Baylor Scott & White Health Plan official header: https://www.bswhealthplan.com/ |
| `anthem.svg` | Wikimedia Commons, `PD-textlogo` (trademarked): https://commons.wikimedia.org/wiki/File:Anthem,_Inc._Logo.svg |

## Public self-pay information

`src/data/selfPay.ts` contains only the practice-approved public fee summary.
The New Patients page, FAQ, and discovery summary use this shared data. Keep
full fee workbooks, billing codes, and unpublished rates out of the repository
and public assets. Visit fees are not bundled prices: retain the separate-charge
notice, estimate phone link, and pre-opening scheduling safeguards.
