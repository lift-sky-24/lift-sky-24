# LiftSky24 website (Next.js + Tailwind CSS)

## Run
```bash
npm install
cp .env.example .env.local     # then fill the values you need
npm run dev                    # http://localhost:3000
npm run build && npm start     # production
```

## Folder structure (simple)

```
src/
├─ app/                      One folder per page. page.js = that page's layout AND its text.
│  ├─ page.js                Home (puts the home sections together)
│  ├─ about/page.js          About
│  ├─ services/page.js       Services overview  (bundles + FAQs are written inside)
│  ├─ services/[slug]/       One page for every service (content comes from data/services.js)
│  ├─ industries/page.js     Industries
│  ├─ blog/page.js           Blog list
│  ├─ blog/[slug]/page.js    Blog article (content comes from data/blog.js)
│  ├─ pricing/page.js        Pricing (all plans + FAQs are at the top of this file)
│  ├─ portfolio/page.js      Portfolio
│  ├─ contact/page.js        Contact (steps + FAQs inside)
│  ├─ privacy-policy/page.js Privacy policy (text at the top of the file)
│  ├─ terms-and-conditions/page.js
│  ├─ api/contact/route.js   Contact form backend
│  └─ layout.js, sitemap.js, robots.js, icon.svg, opengraph-image.js, not-found.js
│
├─ components/
│  ├─ home/                  Home page sections - the TEXT is inside each file
│  │    Hero, Marquee, AboutIntro, ServicesGrid, Process, WhyUs,
│  │    IndustriesGrid, WorkPreview, BlogPreview, Contact
│  ├─ layout/                Header, Footer, SiteEffects (scroll bar, page curtain, animations, toast)
│  ├─ common/                Small parts used on many pages (Logo, Icon, ButtonLink, PageHero, CtaBand,
│  │                         Faq, Stats, SectionHead, Filter, HeroCanvas, ...)
│  ├─ about/ blog/ contact/ pricing/ portfolio/ services/ legal/   only the few interactive pieces
│
├─ data/                     Only LISTS that are used on more than one page
│    site.js (name, email, phone, menu links), services.js, blog.js, industries.js, portfolio.js
│
├─ lib/                      seo.js (meta tags + structured data), utils.js, toast.js
└─ styles/                   CSS of the design (tokens.css = colours, one file per section)
```

### The one rule
- **Text that appears in one place lives in that component / page file.** Want to change the hero text?
  Open `components/home/Hero.jsx`. Pricing? `app/pricing/page.js`. FAQ on the contact page? `app/contact/page.js`.
- **Lists used on several pages live in `data/`**: services (home, header menu, footer, services page),
  blog posts, industries, portfolio projects, and company details in `data/site.js`.

## Common edits
| What | Where |
|---|---|
| Email, phone, address, menu, footer links | `src/data/site.js` |
| Add / edit a service | `src/data/services.js` |
| Add a blog post | `src/data/blog.js` (new object in the list) |
| Add a portfolio project | `src/data/portfolio.js` |
| Colours | `src/styles/tokens.css` |
| Header / footer | `src/components/layout/` |

## Images
Use `<SiteImage src alt width height />` (`components/common/SiteImage.jsx`, built on `next/image`; `alt` is required).
Put files in `public/images/...` and set `image` and `imageAlt` in `data/blog.js` or `data/portfolio.js`.

## SEO
Title, description, canonical, Open Graph and Twitter tags on every page (`lib/seo.js`), JSON-LD (Organization,
WebSite, Breadcrumb, FAQ, Service, BlogPosting), `sitemap.xml`, `robots.txt`, one `<h1>` per page.
Set `NEXT_PUBLIC_SITE_URL` to your real domain.

## Theme (light / dark)
`next-themes` in `app/layout.js` remembers the choice in the browser, so the theme stays the same on every page.

## Contact form
Posts to `/api/contact`. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` in `.env.local` to receive emails.

## Before launch
Replace the placeholder phone number and email in `data/site.js`, check prices in `app/pricing/page.js`,
replace sample blog/portfolio content, and have the Privacy / Terms text reviewed by a lawyer.

## Admin panel (blog and client reviews)
Open `/admin`, log in with `ADMIN_PASSWORD`, then use **Blog posts** and **Client reviews** to add, edit and delete.
Needs a free Upstash Redis database: Vercel project > Storage > add Upstash Redis (it sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`),
then add `ADMIN_PASSWORD` under Environment Variables and redeploy. Changes go live without a rebuild.
Until you save something, the sample posts in `data/blog.js` are shown, and the review sections stay hidden while there are no reviews.

## Portfolio
`data/portfolio.js` is empty on purpose. Add real client websites there and the Portfolio page, the home "Our work" block and the
matching service-page block appear by themselves. The footer link and sitemap entry follow automatically.

## Pricing plans
All 4-plan price tables (one per service) live in `src/data/plans.js`. Edit a price there and both the service page and `/pricing` update.
