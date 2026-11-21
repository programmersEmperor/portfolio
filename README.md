# almualimi.com

Personal portfolio of **Mutasim Al-Mualimi** — Senior Full-Stack Software Engineer & AWS Certified Solutions Architect.

Every page is statically generated at build time. There is no CMS and no database: all content lives in typed TypeScript files and ships as static HTML.

## Stack

- **Next.js 15** (App Router, SSG, `generateStaticParams`) + **React 19**
- **TypeScript** (strict) and **Tailwind CSS v4** with semantic design tokens
- **next-themes** for light / dark / system themes
- CSS-only motion (staggered entrances, scroll reveal, marquee) that respects `prefers-reduced-motion`
- Contact form via a Server Action → EmailJS REST API, validated with **zod**, with a honeypot

## Editing content

| What                       | File                         |
| -------------------------- | ---------------------------- |
| Name, intro, socials, stats | `src/content/site.ts`        |
| Experience, education, certs | `src/content/experience.ts` |
| Projects & side projects   | `src/content/projects.ts`    |
| Capabilities & skills      | `src/content/skills.ts`      |
| FAQs                       | `src/content/faqs.ts`        |
| Testimonials               | `src/content/testimonials.ts` |

Project covers are either a real screenshot (`public/images/projects/*`), a code snippet, or a branded mark — set via the `cover` field. The résumé link comes from `NEXT_PUBLIC_RESUME_URL` (see `.env.example`).

Testimonial photos are picked up automatically at build time from `public/images/testimonials/<slug>.(jpg|png|webp)`; initials are shown until a photo exists.

## Development

```bash
pnpm install
cp .env.example .env.local   # EmailJS keys for the contact form
pnpm dev
```

```bash
pnpm typecheck && pnpm lint && pnpm build
```

## SEO

Per-page metadata and canonicals, a generated Open Graph image (`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt` and `Person` JSON-LD.
