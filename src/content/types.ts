export type SocialPlatform = "github" | "linkedin" | "youtube" | "email" | "whatsapp" | "phone";

export type SocialLink = {
  platform: SocialPlatform;
  href: string;
  handle: string;
  /** External profiles open in a new tab; mailto:/tel: links stay in place. */
  newTab: boolean;
  /** Public profiles (used for structured-data `sameAs`), as opposed to direct contact channels. */
  isProfile: boolean;
};

export type Stat = {
  value: string;
  label: string;
  detail: string;
};

/** A before/after figure from a past role, drawn as a bar in the hero panel. */
export type ImpactBar = {
  label: string;
  change: string;
  /** The "after" value as a percentage of "before". */
  after: number;
};

export type Role = {
  title: string;
  period: string;
  highlights: readonly string[];
};

export type Experience = {
  company: string;
  location: string;
  url?: string;
  period: string;
  roles: readonly Role[];
};

export type ProjectLinkKind = "live" | "source" | "package";

export type ProjectLink = {
  kind: ProjectLinkKind;
  label: string;
  href: string;
};

export type ProjectCover =
  | {
      kind: "image";
      src: string;
      alt: string;
      /** "contain" letterboxes wide screenshots on `background` instead of cropping. */
      fit?: "cover" | "contain";
      position?: "center" | "left" | "top";
      background?: string;
    }
  | { kind: "code"; filename: string; code: string }
  | { kind: "brand"; monogram: string; tagline: string };

export type Project = {
  slug: string;
  name: string;
  summary: string;
  category: "SaaS" | "Product" | "Open source" | "AI";
  role: string;
  year: string;
  accent: string;
  cover: ProjectCover;
  overview: readonly string[];
  highlights: readonly { title: string; description: string }[];
  stack: readonly string[];
  links: readonly ProjectLink[];
  featured: boolean;
};

export type SideProject = {
  name: string;
  description: string;
  href: string;
  stack: readonly string[];
};

export type SkillGroup = {
  title: string;
  skills: readonly string[];
};

export type Capability = {
  title: string;
  description: string;
  icon: "layout" | "server" | "cloud" | "sparkles";
};

export type Education = {
  institution: string;
  credential: string;
  period: string;
};

export type Certification = {
  name: string;
  shortName: string;
  issuer: string;
  issued: string;
  expires?: string;
  badge: { src: string; alt: string };
  description: string;
  domains: readonly string[];
  /** Public verification URL (e.g. Credly). Verify buttons are hidden when unset. */
  verifyUrl?: string;
};

export type Faq = {
  question: string;
  answer: string;
};

export type RelationshipType = "manager" | "senior" | "peer" | "partner";

export type Testimonial = {
  /** Also the avatar filename: public/images/testimonials/<slug>.(jpg|png|webp). */
  slug: string;
  name: string;
  /** Their headline, shortened to the main role. */
  role: string;
  relationshipType: RelationshipType;
  /** How you worked together, as LinkedIn phrases it. */
  relationship: string;
  date: string;
  /** Verbatim LinkedIn text in English; a translation of it in other locales. */
  quote: string;
  /** A word-for-word excerpt of `quote`, used as the pull quote and marked inside the text. */
  highlight: string;
  featured?: boolean;
  profileUrl?: string;
};
