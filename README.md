# Aman Kumar · GTM Engineer

Personal site, built from scratch on Next.js 16 (App Router), Tailwind CSS 4 and Motion. Dark first with a light theme, one page, nine sections.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Where things live

- `content/site.ts`: every word on the site, typed. Components contain no copy. Values in `[square brackets]` are placeholders that stay visible until replaced.
- `app/globals.css`: all design tokens (colors for both themes, type scale, grid, motion) as CSS variables, mapped into the Tailwind theme.
- `components/`: one file per component (Nav, Hero, SignalFeed, CompanyStrip, ImpactNumbers, Experience, CaseNotes, Projects, Toolkit, About, Contact, Footer and their parts).
- `app/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `public/llms.txt`: search and AI visibility. The Person JSON-LD is in `app/page.tsx`.
- `public/logos/`: company logos as single-color SVGs. A company without one shows its initial.

## Still to fill in

Search `content/site.ts` for `[` to find every placeholder: email, LinkedIn URL, Sentrup post URLs, Landmine Soft's one line, the Reddit Radar result, the skill pack repo URL and the hidden traffic figure. Also add `public/resume.pdf`.

Copy rule: no em dashes.
