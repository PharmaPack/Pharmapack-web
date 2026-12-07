# Pharmapack Website

The marketing website for **Pharmapack Pharmaceutical Industries**, a toll manufacturer and private-label producer founded in 2003 in 6th of October City, Egypt.

Built with [Next.js 15](https://nextjs.org) (App Router), React 19, Tailwind CSS v4 and Framer Motion.

## Requirements

- [Node.js](https://nodejs.org) 20 or newer. Node 22 or 24 LTS is recommended, because Node 20 is end-of-life.
- npm (comes with Node.js)

> `tailwindcss` and `@tailwindcss/postcss` are pinned to `4.3.3`, the last release that runs on Node versions older than 20.19. Once everyone building the site is on Node 22+, upgrade them with `npm install -D tailwindcss@latest @tailwindcss/postcss@latest`.

## Getting started

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables (only needed for the contact form)
cp .env.example .env.local        # Windows PowerShell: Copy-Item .env.example .env.local
#    then edit .env.local with real values

# 3. Start the development server
npm run dev
```

Open <http://localhost:3000>. Pages reload automatically when you edit files.

## Scripts

| Command          | What it does                                     |
| ---------------- | ------------------------------------------------ |
| `npm run dev`    | Start the dev server with hot reload (Turbopack) |
| `npm run build`  | Create an optimized production build in `.next/` |
| `npm start`      | Serve the production build (run `build` first)   |
| `npm run lint`   | Check the code with ESLint                       |
| `npm run format` | Format the code with Prettier                    |

## Environment variables

The contact form sends email through Gmail with [Nodemailer](https://nodemailer.com). The rest of the site works without these variables, but the form shows an error until they are set.

| Variable         | Description                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------------ |
| `GMAIL_USERNAME` | Gmail address that sends the messages                                                            |
| `GMAIL_PASSWORD` | A Gmail [App Password](https://myaccount.google.com/apppasswords) (requires 2-Step Verification) |
| `TO_EMAIL`       | Inbox that receives contact form messages                                                        |

`.env.local` is git-ignored. Never commit real credentials.

## Project structure

```
public/                  Images, logos, product photos, certificate PDFs, video
src/
|-- app/
|   |-- layout.js        Root layout: fonts, header, footer, metadata
|   |-- page.js          Home page
|   |-- about/           About page
|   |-- contact/         Contact page
|   |-- products/        Product list and product pages (/products/<slug>)
|   |-- api/send-email/  Contact form API route
|   |-- components/      Header, footer, contact form, shared building blocks
|   |-- sections/        Page sections (hero, services, certificates, etc.)
|   |-- icon.png         Browser tab icon (apple-icon.png for home screens)
|   `-- globals.css      Tailwind setup, brand colors, fonts
|-- data/                Site content: text, products, contact details
`-- lib/motion.js        Shared animation settings
```

## Editing content

Most text lives in `src/data/`, so content can change without touching layout code.

- **Contact details:** `src/data/contact-data.js`.
- **Founding year:** `src/data/company.js`. The footer copyright and the "years of experience" figures use it.
- **Footer links and social media:** `src/data/footer-data.js`. The product links are generated from the product list.

### Adding a product

1. Add an entry to `src/data/products-data.js`. Its `slug` becomes the URL (`/products/<slug>`).
2. Add the main image as `public/products/index-products/<indexImage>`. It is used on the product list and at the top of the product page.
3. Optional gallery photos are found automatically by filename (`.jpg`, `.jpeg`, `.png` or `.webp`):
   - Pharmapack photos: `public/products/pharmapack-products/pharmapack-<slug>-<n>.jpg`. They show only if the product has a `pharmapack` entry.
   - Private-label photos: `public/products/clients-products/privatelabeling-<slug>-<client>-<n>.jpg`, where `<client>` is the client name in lowercase with spaces and symbols replaced by `-`. They show only for clients listed under the product's `privateLabeling`.

Keep photos at or below 2400px on the long side. Next.js serves smaller, optimized versions automatically.

## Design system

- **Colors:** the `--color-brand-*` variables in `src/app/globals.css`, sampled from the official logo. The reds come from the logo's sphere: `brand-red` `#8c1215` (main accent), `brand-red-dark` `#5c0001` (hover), `brand-red-light` `#bc1e24` (gradient highlights). The gray is the tagline gray `#58595b`, and Tailwind's `gray-*` scale is redefined around it.
- **Logo:** `public/logos/pharmapack-logo.png` (full; wide screens and the footer) and `pharmapack-logo-compact.png` (mark and name; the header on small screens). Both are cut from the official "Pharmapack Logo H.pdf".
- **Section headings:** `src/app/components/SectionHeading.jsx` (label, title with a red highlight, animated underline).
- **Main buttons:** `src/app/components/PrimaryButton.jsx` (the logo's red gradient).
- **Animation:** `src/lib/motion.js` holds the shared easing, fade-up and scroll-reveal settings. Visitors who turned on "reduce motion" in their OS get no movement animations.

## SEO

- **Domain:** `SITE_URL` in `src/data/company.js` (`https://www.pharmapackegypt.com`). All absolute URLs, canonical links, the sitemap and share previews use it.
- **Page titles and descriptions:** each page's `metadata` export. Product pages build theirs from `products-data.js`.
- **Sitemap and robots:** generated at `/sitemap.xml` and `/robots.txt` by `src/app/sitemap.js` and `src/app/robots.js`. New products are included automatically.
- **Share image:** `src/app/opengraph-image.png` (1200x630), shown when a page link is shared. Product pages use the product photo instead.
- **Structured data:** company details (`organizationJsonLd` in `company.js`) on the home page, and breadcrumbs on product pages.

After the first deploy, add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://www.pharmapackegypt.com/sitemap.xml`.

## Deployment

The site is set up for [Vercel](https://vercel.com):

1. Import the repository in Vercel. It detects Next.js automatically.
2. Add `GMAIL_USERNAME`, `GMAIL_PASSWORD` and `TO_EMAIL` under **Project > Settings > Environment Variables**.
3. Every push to `main` deploys to production.

Any host that runs Node.js also works: run `npm run build`, then `npm start`. The server listens on port 3000; set the `PORT` variable to change it.
