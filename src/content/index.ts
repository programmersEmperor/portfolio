import type { Locale } from "next-intl";
import * as ar from "./ar";
import * as en from "./en";

/** `satisfies` fails the build if a translation drifts from the English shape. */
const content = { en, ar } satisfies Record<Locale, typeof en>;

export const getContent = (locale: Locale) => content[locale];

export const getProject = (locale: Locale, slug: string) =>
  content[locale].projects.find((project) => project.slug === slug);

/** The featured recommendation gets the editorial treatment; the rest render as cards. */
export const splitTestimonials = (locale: Locale) => {
  const { testimonials } = content[locale];
  const featured = testimonials.find((testimonial) => testimonial.featured) ?? testimonials[0];
  return { featured, others: testimonials.filter((testimonial) => testimonial !== featured) };
};
