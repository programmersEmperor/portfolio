import type { SocialLink } from "./types";

/**
 * Data that is the same in every language. Translated copy lives in messages/*.json (short UI text)
 * and src/content/<locale>/ (long-form content).
 */
export const site = {
  url: "https://almualimi.com",
  email: "mutasim@almualimi.com",
  /** Set NEXT_PUBLIC_RESUME_URL in .env.local / the hosting dashboard. Résumé buttons are hidden when unset. */
  resume: process.env.NEXT_PUBLIC_RESUME_URL || undefined,
  location: { city: "Riyadh", countryCode: "SA" },
  /** NEXT_PUBLIC_OPEN_TO_WORK=true shows the "open to work" badges; anything else hides them. */
  openToWork: process.env.NEXT_PUBLIC_OPEN_TO_WORK === "true",
} as const;

/** Labels come from the `Navigation` messages. */
export const navigation = [
  { key: "home", href: "/" },
  { key: "about", href: "/about" },
  { key: "projects", href: "/projects" },
  { key: "testimonials", href: "/testimonials" },
  { key: "contact", href: "/contact" },
] as const;

/** Pre-filled so visitors can send a message in one tap. */
const WHATSAPP_GREETING = "Hi Mutasim, I came across your portfolio and would like to connect.";

/**
 * NEXT_PUBLIC_PHONE in international format, e.g. "+966 57 391 6176". It's shown as written; the
 * tel: and WhatsApp links use its digits. Phone and WhatsApp links are hidden when unset.
 */
const phone = process.env.NEXT_PUBLIC_PHONE?.trim() || undefined;
const phoneDigits = phone?.replace(/\D/g, "") || undefined;

export const contactPhone =
  phone && phoneDigits
    ? {
        display: phone,
        tel: `tel:+${phoneDigits}`,
        whatsapp: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(WHATSAPP_GREETING)}`,
      }
    : undefined;

/** Labels come from the `Socials` messages. */
export const socials: readonly SocialLink[] = [
  {
    platform: "linkedin",
    handle: "in/mutasim-al-mualimi",
    href: "https://www.linkedin.com/in/mutasim-al-mualimi/",
    newTab: true,
    isProfile: true,
  },
  {
    platform: "github",
    handle: "@programmersEmperor",
    href: "https://github.com/programmersEmperor",
    newTab: true,
    isProfile: true,
  },
  {
    platform: "youtube",
    handle: "@SaaSwithMutasim",
    href: "https://www.youtube.com/@SaaSwithMutasim",
    newTab: true,
    isProfile: true,
  },
  {
    platform: "email",
    handle: site.email,
    href: `mailto:${site.email}`,
    newTab: false,
    isProfile: false,
  },
  ...(contactPhone
    ? [
        {
          platform: "whatsapp",
          handle: contactPhone.display,
          href: contactPhone.whatsapp,
          newTab: true,
          isProfile: false,
        } as const,
        {
          platform: "phone",
          handle: contactPhone.display,
          href: contactPhone.tel,
          newTab: false,
          isProfile: false,
        } as const,
      ]
    : []),
];

export const recommendationsUrl = "https://www.linkedin.com/in/mutasim-al-mualimi/details/recommendations/";

export const marqueeTech = [
  "TypeScript",
  "Python",
  "React",
  "Next.js",
  "Node.js",
  "AWS",
  "PostgreSQL",
  "Tailwind CSS",
  "Docker",
  "LangChain",
  "Ollama",
  "Stripe",
  "Prisma",
  "GitHub Actions",
] as const;
