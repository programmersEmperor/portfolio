import type { SocialLink, Stat } from "./types";

export const site = {
  url: "https://almualimi.com",
  name: "Mutasim Al-Mualimi",
  shortName: "Mutasim",
  role: "Senior Full-Stack Software Engineer",
  credential: "AWS Certified Solutions Architect",
  email: "mutasim@almualimi.com",
  /** Set NEXT_PUBLIC_RESUME_URL in .env.local / the hosting dashboard. Résumé buttons are hidden when unset. */
  resume: process.env.NEXT_PUBLIC_RESUME_URL || undefined,
  location: { city: "Riyadh", country: "Saudi Arabia", countryCode: "SA" },
  /** NEXT_PUBLIC_OPEN_TO_WORK=true shows the "open to work" badges; anything else hides them. */
  openToWork: process.env.NEXT_PUBLIC_OPEN_TO_WORK === "true",
  availability: "Open to new opportunities",
  description:
    "Senior Full-Stack Software Engineer and AWS Certified Solutions Architect. I build scalable, AI-powered SaaS products with React, Next.js, Node.js and AWS.",
  headline: "I build scalable, AI-powered SaaS products",
  intro:
    "Senior full-stack engineer with 4+ years shipping React, Next.js and Node.js products. I've led a team of five, co-founded MaskAPI, and design cloud systems that are secure, available and cost-efficient.",
  languages: ["English (Fluent)", "Arabic (Native)"],
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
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

export const socials: readonly SocialLink[] = [
  {
    platform: "linkedin",
    label: "LinkedIn",
    handle: "in/mutasim-al-mualimi",
    href: "https://www.linkedin.com/in/mutasim-al-mualimi/",
    newTab: true,
    isProfile: true,
  },
  {
    platform: "github",
    label: "GitHub",
    handle: "@programmersEmperor",
    href: "https://github.com/programmersEmperor",
    newTab: true,
    isProfile: true,
  },
  {
    platform: "youtube",
    label: "YouTube",
    handle: "@SaaSwithMutasim",
    href: "https://www.youtube.com/@SaaSwithMutasim",
    newTab: true,
    isProfile: true,
  },
  {
    platform: "email",
    label: "Email",
    handle: site.email,
    href: `mailto:${site.email}`,
    newTab: false,
    isProfile: false,
  },
  ...(contactPhone
    ? [
        {
          platform: "whatsapp",
          label: "WhatsApp",
          handle: contactPhone.display,
          href: contactPhone.whatsapp,
          newTab: true,
          isProfile: false,
        } as const,
        {
          platform: "phone",
          label: "Phone",
          handle: contactPhone.display,
          href: contactPhone.tel,
          newTab: false,
          isProfile: false,
        } as const,
      ]
    : []),
];

export const stats: readonly Stat[] = [
  {
    value: "4+",
    label: "Years in production",
    detail: "Shipping React, Next.js and Node.js products since 2022.",
  },
  {
    value: "45%",
    label: "Lower operating cost",
    detail: "After leading the move to a serverless architecture.",
  },
  {
    value: "8k+",
    label: "API calls saved daily",
    detail: "Per active user, by replacing polling with push notifications.",
  },
  {
    value: "5",
    label: "Engineers led",
    detail: "Mentored a team to ship a new API platform end to end.",
  },
];

/** Before/after figures from past roles (see content/experience.ts), drawn as bars in the hero panel. */
export const impactBars = [
  { label: "Operating cost", change: "−45%", after: 55 },
  { label: "Deployment time", change: "−22%", after: 78 },
  { label: "Page load time", change: "−21%", after: 79 },
] as const;
