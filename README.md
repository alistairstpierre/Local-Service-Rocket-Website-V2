# Local Service Rocket — Marketing Website

Astro marketing site for Local Service Rocket (LSR). Built from the HTML design references in `Claude Design Files/`. Static output, ready for Vercel.

## Quick start

```powershell
npm install
npm run dev
```

Open http://localhost:4321

```powershell
npm run build
npm run preview
```

### Images and fonts

Raster originals live in `assets-src/` (never deployed). `public/assets/` holds only
generated output, so **do not edit files in `public/assets/` by hand**.

```powershell
npm run images    # regenerate AVIF + WebP + fallbacks, then minify SVGs
npm run weight    # after a build: report real first-load transfer weight
```

To add an image: drop the original in `assets-src/`, add an entry to
`src/data/images.js` (source file, the widths it renders at, fallback format),
run `npm run images`, then use it with `<Picture name="your-key" alt="..." />`.
Manrope is self-hosted from `public/fonts/`, so no Google Fonts request is made.

## Deploy to Vercel

1. Push this repo to GitHub (or import the folder in the Vercel dashboard).
2. Framework Preset: **Astro** (auto-detected).
3. Build command: `npm run build` · Output: `dist`
4. Deploy. No adapter needed — `output: 'static'` in `astro.config.mjs`.

### Daily blog cron

The GitHub Action `.github/workflows/publish-blog.yml` checks daily (20:00 UTC /
08:00 NZ) and ships at most one ready draft whose `publishAfter` date has arrived.
It commits from `blog-queue/`; Vercel redeploys from `main` automatically.

**No PAT, Deploy Hook, or Vercel Cron needed** — a Deploy Hook only rebuilds existing
code; it cannot move a queued post into the repo. The Action uses GitHub’s built-in
`GITHUB_TOKEN` to push.

Smoke test: GitHub → **Actions** → **Publish next blog post** → **Run workflow**.

```powershell
npm run blog:publish-dry
```

Details: `blog-queue/README.md`.

### Contact form (EmailJS)

`/contact` sends the free-audit form through EmailJS. Keys live in `.env`
(see `.env.example`). On Vercel, add the same `PUBLIC_EMAILJS_*` vars.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_EMAILJS_SERVICE_ID` | EmailJS service |
| `PUBLIC_EMAILJS_TEMPLATE_ID` | Email template |
| `PUBLIC_EMAILJS_PUBLIC_KEY` | EmailJS public key |

In the EmailJS template, map fields `from_name`, `reply_to`, `phone`, `company`,
`website`, `reason`, `message`. For screenshots: Attachments → one Form File
Attachment with parameter name `photos` (the form sends up to 4 files under that
one name, 2 MB combined, which is the Professional plan cap). Without that
attachment configured, EmailJS treats the file as a text variable and rejects
anything over 50 KB with a 413. Set Reply-To to `{{reply_to}}` and restrict
allowed domains in the EmailJS dashboard so the public key only works on your
site.

### Free Google report (Railway API)

`/free-report` posts to the analysis API in `LSRMarketingAnalysisTool` (hosted
on Railway). This site only needs the public API URL — vendor keys stay on
Railway.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_ANALYSIS_API_URL` | Origin of the Railway API, e.g. `https://api-production-cdde3.up.railway.app`. Local `astro dev` uses `http://localhost:4322` instead so listing search does not burn the live daily cap. |

### Google Ads conversion tracking

Tracks **Growth Audit Booked** when someone finishes the LeadConnector calendar
on `/growth-audit` (iframe `msgsndr-booking-complete`). No Tag Manager — the
Google tag loads from `BaseLayout` via `GoogleAds.astro`. Add the same vars on
Vercel.

| Variable | Purpose |
| --- | --- |
| `PUBLIC_GOOGLE_ADS_ID` | Google tag ID, e.g. `AW-18541348920` |
| `PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` | Label for Growth Audit Booked, e.g. `2gg6CLf1mLsdELiQmolF` |

## Pages

| Route | Notes |
| --- | --- |
| `/` | Homepage — electrician-led (`marketing for electricians`) |
| `/marketing-for-service-companies` | Broader all-trades offer (former homepage) |
| `/about` | Alistair + company story (`electrician marketing company`) |
| `/flight-plan` | The System: Pre-flight / Liftoff / Orbit stages |
| `/growth-audit` | Free Growth Audit booking (`Growth Audit Page.html`). Main CTA. 4-step form → LeadConnector calendar |
| `/get-started` | Hidden. 301 to `/growth-audit`. Old page kept at `src/archived/get-started.astro` |
| `/contact` | Contact form: question, free audit, or coaching (EmailJS + screenshots) |
| `/free-report` | Trade landing (`Free Report - Landing.dc.html`): trade (electrician | plumber), email, business city and state, then GBP picker, phone, SMS consent → Railway analysis API |
| `/free-report/view` | After the form, opens immediately and polls `GET /api/reports/:id`. Sections fill in as snapshots land. Overall shop rankings stay hidden until the last check finishes, with an estimated time remaining in the dock. No `id` shows the example. |
| `/services` | Services hub (`electrician marketing services`) |
| `/services/electrician-seo` | Electrician SEO & reviews (`electrician seo agency`) |
| `/services/electrician-advertising` | Electrician advertising: LSAs + Google Ads (`electrician advertising`) |
| `/services/electrician-websites` | Electrician websites |
| `/services/hiring-electricians` | Hiring electricians (Facebook sprints) |
| `/services/electrician-branding` | Electrician branding |
| `/services/electrician-lead-tracking` | Lead tracking by booked jobs |

Old service URLs (`/services/paid-ads`, `/local-seo`, `/websites`, `/hiring`, `/branding`,
`/tracking`) 308-redirect to the new slugs via `redirects` in `vercel.json`. Keyword choices per page:
`docs/KEYWORD-RESEARCH-ELECTRICIANS.md`.
| `/for/electrician-marketing` (etc.) | Trade SEO/ad landings for each Who We Help trade |
| `/case-studies` | Case studies hub: three ways in (Rewired / Honest Hank's / Dry Duck) |
| `/case-studies/rewired` | Rewired case study |
| `/case-studies/honest-hanks` | Honest Hank's case study |
| `/case-studies/dry-duck` | Dry Duck case study |
| `/case-studies/hooked-up` | Hooked Up Electric case study |
| `/blog` | Blog index |
| `/blog/rewired-big-agency-rebuild` | Rewired big-agency rebuild story |
| `/blog/electrician-lsa-playbook` | Ultimate electrician LSA playbook (setup, score, 2026 Ads migration) |
| `/blog/electrician-local-services-ads` | Hooked Up / LSA for electricians |
| `/blog/hiring-electricians-facebook-vs-indeed` | Facebook hiring vs Indeed |
| `/blog/bad-vs-good-agency` | Bad vs good agencies |
| `/blog/realistic-marketing-expectations` | Marketing expectations |
| `/blog/good-google-marketing` | What good Google marketing looks like |
| `/blog/ai-websites-arent-slop` | AI website myths |
| `/blog/google-category-relevance` | GBP category lesson |
| `/blog/dry-duck-launch` | Dry Duck launch story |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |

## Project structure

```
├── Claude Design Files/          # Design handoff (reference only)
├── Found By Friday Brain Dumps/  # Source transcripts for content
├── assets-src/                   # Raster ORIGINALS (not deployed) - input to npm run images
│                                 # Includes lsa-*.png screenshots for /blog/electrician-lsa-playbook
├── content/
│   ├── CONTENT-GAPS-AND-INTERVIEW.md  # Gaps checklist + dump prompts
│   └── VSL-SCRIPT.md             # As-recorded transcript + timecoded graphics brief for the /get-started video
├── blog-queue/                   # Weekly publish queue (ready drafts + queue.json)
│   ├── README.md                 # How the GitHub Action publishes one post/week
│   ├── queue.json                 # Ordered schedule (publishAfter + status)
│   └── posts/                    # .astro drafts waiting to go live
├── .github/workflows/
│   └── publish-blog.yml          # Daily schedule: publish-next-blog.mjs → commit → Vercel rebuilds
├── docs/
│   ├── BLOG-FRAMEWORK.md         # Editorial standard, Evidence Bank, trade-keyword SEO + topic queue
│   ├── KEYWORD-RESEARCH-ELECTRICIANS.md  # Planner volumes + primary organic/paid targets for electrician domination
│   └── SITE-STRUCTURE-AND-SEO-GUIDE.md  # Client home-service site SEO/IA playbook
├── scripts/
│   ├── optimize-images.mjs       # assets-src -> AVIF/WebP/fallback + image-sizes.json
│   ├── optimize-svg.mjs          # Strips C2PA metadata, minifies public/assets SVGs
│   ├── page-weight.mjs           # Reports first-load transfer weight of built pages
│   ├── publish-next-blog.mjs     # Moves next due queue post onto src/pages/blog/
│   └── generate-trade-queue-posts.mjs  # Seeds trade-specific drafts into blog-queue/
├── public/
│   ├── robots.txt                # Allow all + Sitemap URL for GSC / crawlers
│   ├── llms.txt                  # Hand-written site summary for AI assistants; electrician search phrases → pages, audit, case studies
│   ├── assets/                   # GENERATED images + trade/service SVGs (do not hand-edit)
│   ├── fonts/                    # Self-hosted Manrope variable woff2
│   └── free-report/              # Example report GBP thumbs + one reused Tampa map snapshot
├── src/
│   ├── components/
│   │   ├── ComparisonSection.astro  # Why LSR is different table (about page)
│   │   ├── Footer.astro
│   │   ├── GoogleAds.astro         # Google Ads gtag base tag (PUBLIC_GOOGLE_ADS_ID)
│   │   ├── GooglePartnerBadge.astro  # Official 2026 Partner snippet (Hero + PricingOffer)
│   │   ├── Hero.astro
│   │   ├── Logo.astro
│   │   ├── Nav.astro             # Sticky header; mobile menu + fixed full-width Growth Audit CTA bar
│   │   ├── Picture.astro         # <picture> AVIF/WebP wrapper used for every raster
│   │   └── PricingOffer.astro    # Flight Plan pricing tiers (hidden; audit is the CTA)
│   ├── lib/
│   │   ├── free-report-copy.ts     # Headlines from overall score (not Map Pack alone); why / how-to-improve notes for Map Pack (3 searches), website, and AI; US-only note lives in the report footer
│   │   ├── free-report-example.ts  # Fallback dataset for photo counts, posts, extra AI platforms
│   │   ├── keyword-match.ts        # Full / partial / no keyword match against the main keyword + its variations (mirror of the API's keyword-match.ts)
│   │   └── free-report-render.ts   # Maps PublicReport + examples into the report HTML (Map Pack = 3 phone searches, score = average of those 3, who-made-the-map cards, why/improve under the lede, GBP Book online on the profile board, GBP↔website NAP + hours board (name/phone/address/hours), ranked alt text + service/city keyword rows, indexed÷sitemap ratio row, title/H1 quality + LocalBusiness schema rows, off-site HCP form = orange on the website board, boards in score order, review 65/35, website = speed 30% + site 70% unpublished, About keyword/services/locations, fastest = lowest LCP)
│   ├── data/
│   │   ├── blog-posts.js         # Blog hub cards (cron prepends here on publish)
│   │   ├── images.js             # Image manifest (widths, formats) shared by script + Picture
│   │   ├── image-sizes.json      # GENERATED intrinsic sizes, prevents layout shift
│   │   ├── pricing-tiers.ts      # Hidden fee cards (PricingOffer unused while audit is the CTA)
│   │   ├── schema.ts             # Shared JSON-LD helpers (Part 5 of SEO guide)
│   │   ├── lsa-industries.ts     # Google LSA business-type autocomplete list for /free-report
│   │   └── trades.ts             # Who We Help trade landing copy + slugs
│   ├── layouts/
│   │   ├── BaseLayout.astro      # Shell + canonical/OG/Twitter (+ optional JSON-LD + Google Ads)
│   │   ├── BlogLayout.astro      # Blog article shell + author block, FAQ block, BlogPosting/FAQPage JSON-LD
│   │   ├── CaseStudyLayout.astro # Shared client story template
│   │   ├── LegalLayout.astro
│   │   ├── ServiceLayout.astro   # Shared service detail template
│   │   └── TradeLayout.astro     # /for/[slug] SEO/ad landings (guide service order)
│   ├── archived/
│   │   └── get-started.astro     # Hidden VSL/onboarding page; /get-started 301s to /growth-audit
│   ├── pages/
│   │   ├── index.astro           # Electrician-led homepage
│   │   ├── marketing-for-service-companies.astro  # All-trades offer (former homepage)
│   │   ├── about.astro
│   │   ├── flight-plan.astro     # Stage layout w/ tilted photo cards (design: The Flight Plan.dc.html)
│   │   ├── growth-audit.astro    # Free Growth Audit booking (main CTA)
│   │   ├── contact.astro         # Free audit form → EmailJS (PUBLIC_EMAILJS_*)
│   │   ├── free-report/
│   │   │   ├── index.astro       # Lead magnet form → Railway POST /api/reports
│   │   │   └── view.astro        # Polls GET /api/reports/:id → full report layout
│   │   ├── privacy.astro
│   │   ├── terms.astro
│   │   ├── for/
│   │   │   └── [slug].astro      # Trade landings (electrician-marketing, etc.)
│   │   ├── blog/
│   │   │   ├── index.astro
│   │   │   ├── ai-websites-arent-slop.astro
│   │   │   ├── bad-vs-good-agency.astro
│   │   │   ├── dry-duck-launch.astro
│   │   │   ├── electrician-local-services-ads.astro
│   │   │   ├── good-google-marketing.astro
│   │   │   ├── google-category-relevance.astro
│   │   │   ├── hiring-electricians-facebook-vs-indeed.astro
│   │   │   ├── realistic-marketing-expectations.astro
│   │   │   └── rewired-big-agency-rebuild.astro
│   │   ├── case-studies/
│   │   │   ├── index.astro
│   │   │   ├── dry-duck.astro
│   │   │   ├── hooked-up.astro
│   │   │   ├── honest-hanks.astro
│   │   │   └── rewired.astro
│   │   └── services/
│   │       ├── index.astro
│   │       ├── electrician-advertising.astro
│   │       ├── electrician-branding.astro
│   │       ├── electrician-lead-tracking.astro
│   │       ├── electrician-seo.astro
│   │       ├── electrician-websites.astro
│   │       └── hiring-electricians.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs              # static + sitemap + prefetch + inlined CSS
├── vercel.json                   # Cache-Control + 301s (old service slugs, /get-started → /growth-audit)
├── package.json
└── tsconfig.json
```

## Performance

The site ships no third-party requests and ~2 kB of JavaScript. Keep it that way:

- **Images** always go through `<Picture>` (AVIF → WebP → JPG/PNG fallback, intrinsic
  width/height, `loading="lazy"` by default). Only the LCP image on a page should get
  `loading="eager" fetchpriority="high"`.
- **Fonts** are one self-hosted variable woff2 (24 kB, weights 400–800), preloaded in
  `BaseLayout` with `font-display: swap`.
- **CSS** is inlined per page (`build.inlineStylesheets: 'always'`) so nothing blocks
  render; `prefetch` on hover makes internal navigation feel instant.
- **Scoped styles gotcha:** `<Picture>` renders its `<img>` from a child component, so
  parent rules must use `:global()` (e.g. `.cs-media :global(img)`) or they will not match.
- **Video is always click-to-play.** Never ship a YouTube or Loom `<iframe>` in the initial
  HTML — it would undo the zero-third-party-request rule on its own. Both players
  (`.why-video-facade` on `/`, `.vsl-facade` on `/get-started`) render a styled button and
  inject the iframe on click. The injected iframe needs **inline** styles: Astro's scoped CSS
  can't reach an element created at runtime, and it will otherwise default to 300x150.
- Run `npm run weight` after a build to check a page has not regressed.

## SEO notes

- **Sitemap (GSC):** `@astrojs/sitemap` runs on every `npm run build` / Vercel deploy and writes
  `sitemap-index.xml` + `sitemap-0.xml` from the live page set (new pages, renamed routes, and
  removals are picked up automatically). Submit this once in Google Search Console:
  `https://www.localservicerocket.com/sitemap-index.xml`
  `public/robots.txt` also points crawlers at that index. Head tags include `rel=sitemap`.
  Format matches Google’s preferred shape: UTF-8 XML at site root, absolute `https` URLs only,
  no fake `lastmod` / `changefreq` / `priority` (Google ignores or distrusts those when inaccurate).
- **llms.txt:** `public/llms.txt` is hand-written, unlike the sitemap. When you add or rename a page,
  change pricing, or add an electrician blog post, update it by hand.
- **Canonical URL form:** `https://www.localservicerocket.com/path`, www host, no trailing slash
  (homepage is `/`). Vercel redirects the apex domain to www, so `site` in `astro.config.mjs` and
  `SITE` in `src/data/schema.ts` must stay on www. `trailingSlash: 'never'` + `build.format: 'file'`
  (Astro) and `cleanUrls` + `trailingSlash: false` (`vercel.json`) make `/services/` 308 to
  `/services`. Write internal links without a trailing slash.
- **Agency site (this repo):** `BaseLayout` sets canonical, Open Graph, Twitter Card, `lang=en-US`, and `rel=sitemap`. Pages emit JSON-LD via `src/data/schema.ts` (Organization, WebSite, WebPage/Service/FAQ/Breadcrumb as relevant). Document titles and meta descriptions follow Part 7 length/keyword rules where adapted for a national agency (location omitted when scope is US-wide). H1s are kept reader-first; trade landings and services use keyword-led titles. Homepage is intentionally left as the brand entry.
- **Client trade sites:** Follow `docs/SITE-STRUCTURE-AND-SEO-GUIDE.md` (one location, service/city pages, schema, Part 7 copy rules). Do not force that full client page map onto the LSR agency marketing site.
- **Blog posts:** Follow `docs/BLOG-FRAMEWORK.md`. Every post must carry a *receipt* — a real client number, a named company, or a mistake we made — and score 7+ on the Ship Test before it goes live. Posts open with the answer in sentence one (BLUF), use question-shaped H2s, and pass a `faqs` array to `BlogLayout` so `FAQPage` schema and the FAQ block render. Keep `readTime` honest: measure it, don't guess. Any client figure used in a post must already exist on a case study page, and the Evidence Bank in the framework doc is the canonical list. Owners search with their **trade in the query** (`electrician Local Services Ads`, `hire electricians Facebook`) — put the trade in the title when the receipt belongs to that trade, cross-link `/for/{trade}-marketing`, and only write trade spins when you have a second real receipt (see the framework’s trade-keyword section).
## Design tokens (summary)

- Font: Manrope (400–800), self-hosted variable woff2 from `public/fonts/`
- Accent: `#e8590c` · Dark panels: `#1b1d23` · Page shell max width: **1280px** (`--max`, `.container`) — same on every page as the homepage
- Long-form reading uses `.measure` (orange spine + hatch rail) so copy can stay narrower without shrinking the page shell; `--prose` / `--prose-wide` are only for that rail, never for whole-page containers
- Soft section bands: `.band` / `.band-tight`
- Free audit calendar: `https://api.leadconnectorhq.com/widget/booking/RxERi6yLg9QORxQ2w9WA`

## Still placeholders / later

See `content/CONTENT-GAPS-AND-INTERVIEW.md` for the full checklist and interview prompts.

- Loom video on `/get-started`
- Rewired “Where they started” copy
- Case studies: Honest Hank's, Dry Duck, others
- Hooked Up Electric team photo
