<div align="center">
  <img alt="Aman Kumar" src="./public/me.png" width="180" height="180">
  <h1>Aman Kumar</h1>
  <p>GTM engineer who builds AI automation.</p>
  <a href="https://amankumar002.vercel.app/">View the live site</a> ·
  <a href="https://www.linkedin.com/in/aman-kumar-537a73296/">LinkedIn</a> ·
  <a href="https://github.com/Mortarion002">GitHub</a>
</div>

---

## Overview

Personal site: growth and GTM experience, impact numbers, and AI automation and web projects. It is a single Next.js 14 app, dark theme by default, and nearly all content lives in one file, `src/data/resume.tsx`.

## Tech stack

- **Framework:** Next.js 14 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS, shadcn/ui
- **Animation:** framer-motion (magicui blur-fade and dock)
- **Blog:** MDX files in `content/`, rendered with remark, rehype and Shiki

## Getting started

```bash
git clone https://github.com/Mortarion002/Portfolio-Growth.git
cd Portfolio-Growth
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Editing content

All sections are driven by `src/data/resume.tsx`:

- `description`, `summary`: hero line and About text
- `impact`: headline numbers (only figures cleared to share)
- `work`: experience rows (logo, role, company, dates, highlights)
- `caseStudies`, `content`: case studies and content channels
- Company logos live in `public/logos/`; a role without `logoUrl` shows its initials
- `projects`: each has a `category` (`automation` or `web`) for the filter, and a `status` (`Live`, `Active`, `Shipped`, `Older`) for the badge
- `skills`: grouped skill badges

Copy rule: no em dashes.

## Deployment

Deployed on Vercel. Pushing to `main` deploys production; other branches get preview URLs.

## Credits

Built on the open-source [portfolio template](https://github.com/dillionverma/portfolio) by Dillion Verma (MIT).

## License

MIT. See [LICENSE](./LICENSE).
