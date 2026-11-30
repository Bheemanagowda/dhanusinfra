# Dhanush Infra — Website

A modern, animated, single-page site for the Dhanush Infra construction company.

**Stack:** Next.js 15 (App Router) · React 19 · GSAP 3 + ScrollTrigger (`@gsap/react`) · Lenis smooth scroll · Tailwind CSS 3

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Requires Node 18.18+ (Node 20 LTS recommended). Deploys as-is to Vercel, or any Node host with `npm run build && npm start`.

## Pages

| Route | Page |
|-------|------|
| `/` | Home (time-lapse hero, services, process, projects, estimate, contact) |
| `/services` | All 13 services as cards, each with **Enquire** |
| `/services/<slug>` | A page for each service: header, **sidebar with all services**, overview, what we offer, where it's used, how we work, and an **Enquiry popup** |
| `/projects` | Ongoing + completed projects |
| `/projects/completed`, `/projects/ongoing` | Each list on its own (menu: Projects ▸ Completed / Ongoing). Ongoing cards show a progress bar (`progress` in `lib/data.js`) |
| `/clients` | All client logos |
| `/gallery` | Masonry photo gallery with filters + lightbox (← → keys) |
| `/careers` | Why join, open positions, **Apply** popup per job, general application |
| `/contact` | Contact form + Google Map |

**Enquiry popup:** it shows the selected service's photo and name, a read-only Service field, then Name, Phone, Email, Message and Submit. Submissions go to `/api/contact` with `type: 'service' | 'career' | 'contact'`.

The services dropdown in the top menu lists all 13 services.

## Sections (home page)

| # | Section | Animation |
|---|---------|-----------|
| – | Preloader | 000→100 counter, then a clip-path wipe |
| – | Navbar | Hides when you scroll down and comes back when you scroll up; glass pill style; full-screen mobile menu |
| – | Hero | **Auto-playing slider of 5 main services** (set in `heroSlides`, `lib/data.js`). Text on the left, photo on the right with a wipe + zoom transition. A tab with a progress bar for each slide; pauses on hover and when scrolled away; prev/next buttons |
| 05 | Clients | Two rows of client logos scrolling in opposite directions (pause on hover) |
| – | Marquee | Endless service ticker that **speeds up with scroll velocity** |
| 01 | About | Statement lights up word by word on scroll; image clip-reveal |
| 02 | Services | **Pinned horizontal scroll** on desktop; stacked cards on mobile/tablet |
| 03 | Process | Sticky heading; a timeline line fills in as you scroll |
| 04 | Projects | Category filters with animated re-layout; hover zoom |
| – | Stats | Count-up numbers |
| 05 | Estimator | **Interactive cost calculator** (area, package, add-ons) → sends the estimate into the contact form |
| 06 | Why us | Cards with a spotlight that follows the cursor |
| 07 | Contact | Validated form → `/api/contact` |
| – | Footer | Big animated wordmark |
| – | WhatsApp | Floating chat button |

Also included: custom cursor (mouse only), film-grain texture, SEO metadata, Open Graph, JSON-LD (`GeneralContractor`), `sitemap.xml`, `robots.txt`, favicon. All motion is switched off for users who set **prefers-reduced-motion**.

## Editing content

All text, services, projects, stats, prices and contact details are in **`lib/data.js`**.

Before launch, replace everything marked `PLACEHOLDER`:
- phone, WhatsApp number, email, address, domain (`site`)
- projects, gallery and career openings (titles, locations, photos)
- `careersEmail` and `mapEmbed` (Google Maps → Share → Embed a map → copy the `src` URL)
- stats (years, project count, sq ft, on-time %)
- estimator rates per sq ft (`packages`, `addons`)
- check that the “Why us” promises (warranty, timelines) match what the company actually offers

### Photos
The site currently uses **free stock photos from Unsplash** as stand-ins (service cards, projects, gallery, about). Replace them with Dhanush Infra's own site photos before launch, because visitors will assume the photos show your work. Set the paths in `lib/data.js` (`photos`, `projects`, `gallery`, `aboutImage`).

Put images in `public/images/`:
- `about.jpg` (portrait, about 1200×1500)
- `services/<slug>.jpg`, one for each service, for example `services/acp-cladding.jpg` (landscape 16:9, about 1600×900). Slugs are in `lib/data.js`.
- `projects/project-1.jpg` … `project-9.jpg` (portrait 4:5)
- `gallery/g1.jpg` … `g18.jpg` (any shape)
- `careers.jpg` (shown in the apply popup)

If a photo is missing, a styled blueprint gradient shows in its place, so the layout never breaks. Compress the images (WebP/JPG under 300 KB) for speed.

### Brand colours / fonts
`tailwind.config.js`: `accent` (safety orange `#FF5A1F`), `ink`, `concrete`, `sand`.
Fonts (in `app/layout.js` via `next/font`): Barlow Condensed (display), Manrope (body), JetBrains Mono (labels).

## Contact form emails
`app/api/contact/route.js` checks each enquiry and logs it. To get the enquiries by email, connect a provider such as Resend or Nodemailer at the `TODO` line, and put the API keys in `.env.local`.

## Structure

```
app/
  layout.js          fonts, SEO, JSON-LD, global providers
  page.js            section order
  globals.css
  api/contact/route.js
  sitemap.js, robots.js, icon.svg
components/          one file per section + Icon, Photo, SectionLabel
lib/
  data.js            ← all content
  gsap.js            GSAP plugin registration + smooth anchor scroll
public/images/       your photos
```

## Hero slider
- Pick the 5 services and edit headlines in `heroSlides` (`lib/data.js`).
- Slide time: `DURATION` at the top of `components/Hero.jsx`.

## Clients
Edit `clients` in `lib/data.js`. Add logo files to `public/images/clients/` and set `logo: '/images/clients/acme.png'`. PNG or SVG with a transparent background works best. Without a logo, the name shows as a text wordmark.
