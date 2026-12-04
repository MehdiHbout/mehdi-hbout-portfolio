# Mehdi HBOUT — IT Transformation & Consulting

Professional bilingual portfolio for **Mehdi HBOUT**, presenting a senior IT transformation and project delivery profile: consulting, multi-project governance, business process improvement, technical leadership and solution implementation.

Live site: [https://mehdi-hbout-portfolio.vercel.app](https://mehdi-hbout-portfolio.vercel.app)

## Tech stack

- Next.js 15 (App Router)
- React 19
- TypeScript
- Tailwind CSS
- Lucide React
- Vercel

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). French version: [http://localhost:3000/fr](http://localhost:3000/fr).

## Production build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Content organization

All professional copy lives in a centralized content model:

- `lib/content/en.ts` — English
- `lib/content/fr.ts` — French
- `lib/content/index.ts` — `getContent(locale)`
- `lib/site.ts` — URLs, email, LinkedIn, CV paths
- `types/content.ts` — shared types

Do not duplicate section copy inside components. Update both locales together.

## Translation structure

- `/` is the English homepage (default).
- `/fr` is the French homepage.
- The EN / FR selector is a plain route switch.
- Metadata, `hreflang` and sitemap include both locales.

## CV update procedure

Place the approved public PDFs at:

- `public/cv-en.pdf` — English CV
- `public/cv-fr.pdf` — French CV

`/cv.pdf` remains available and rewrites to the English CV (`next.config.ts`).

These PDFs contain personal contact details. Only publish files explicitly approved for public distribution. Do not generate substitute CVs.

## SEO and social sharing

Configured in `lib/seo.ts`, `app/layout.tsx`, `app/fr/layout.tsx`, `app/sitemap.ts`, `app/robots.ts`.

Open Graph and Twitter images are generated from `app/opengraph-image.tsx` and `app/twitter-image.tsx`.

`metadataBase` is `https://mehdi-hbout-portfolio.vercel.app`.

## Deployment

Push to GitHub. Vercel deploys from the connected repository. Do not merge to `main` until the preview has been reviewed.

`public/app-ads.txt` is preserved for publisher configuration.

## Confidentiality

The GitHub repository is public. Case studies are generalized. Do not commit internal platform names, control names, datasets, secrets or confidential vendor identities.

## Positioning

The site presents target-compatible seniority in:

1. Senior IT Transformation Consultant
2. IT Team Manager
3. Senior IT Project Manager
4. Technical Lead

These are target roles, not claimed official job titles beyond the experience listed on the site.
