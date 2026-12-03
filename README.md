# almualimi.com

Personal portfolio of **Mutasim Al-Mualimi** — Senior Full-Stack Software Engineer & AWS Certified Solutions Architect.

Every page is statically generated at build time. There is no CMS and no database: all content lives in typed TypeScript files and ships as static HTML.

## Stack

- **Next.js 15** (App Router, SSG, `generateStaticParams`) + **React 19**
- **next-intl** for `/en` and `/ar` routes, statically rendered
- **TypeScript** (strict) and **Tailwind CSS v4** with semantic design tokens
- **next-themes** for light / dark / system themes
- CSS-only motion (staggered entrances, scroll reveal, marquee) that respects `prefers-reduced-motion`

## Editing content

The site is bilingual: English at `/en/...` and Arabic (right-to-left) at `/ar/...`, built with [next-intl](https://next-intl.dev). `/` redirects to the visitor's preferred language.

| What                                          | File                                      |
| --------------------------------------------- | ----------------------------------------- |
| UI text: nav, buttons, headings, page titles  | `messages/en.json`, `messages/ar.json`    |
| Stats & impact figures                        | `src/content/<locale>/profile.ts`         |
| Experience, education, certs                  | `src/content/<locale>/experience.ts`      |
| Projects & side projects                      | `src/content/<locale>/projects.ts`        |
| Capabilities & skills                         | `src/content/<locale>/skills.ts`          |
| FAQs                                          | `src/content/<locale>/faqs.ts`            |
| Testimonials                                  | `src/content/<locale>/testimonials.ts`    |
| Links, email, socials (same in every language) | `src/content/site.ts`                    |

Every English file has an Arabic twin with the same shape; the build fails if they drift apart (`src/content/index.ts`). Testimonial quotes are verbatim LinkedIn text, so they stay in English in both versions.

Project covers are either a real screenshot (`public/images/projects/*`), a code snippet, or a branded mark — set via the `cover` field. The résumé link comes from `NEXT_PUBLIC_RESUME_URL` (see `.env.example`).

Testimonial photos are picked up automatically at build time from `public/images/testimonials/<slug>.(jpg|png|webp)`; initials are shown until a photo exists.

## Development

```bash
pnpm install
cp .env.example .env.local   # optional public links (résumé, Credly, phone)
pnpm dev
```

```bash
pnpm typecheck && pnpm lint && pnpm build
```

## SEO

Per-page metadata and canonicals, a generated Open Graph image (`src/app/opengraph-image.tsx`), `sitemap.xml`, `robots.txt` and `Person` JSON-LD.
