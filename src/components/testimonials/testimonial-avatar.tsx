import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import type { CSSProperties } from "react";
import type { Testimonial } from "@/content/types";
import { cn } from "@/lib/utils";

const AVATAR_DIR = "images/testimonials";
const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "avif"] as const;

/**
 * Pages are statically generated, so this runs at build time:
 * drop `public/images/testimonials/<slug>.jpg` in and the photo replaces the initials on the next build.
 */
const findAvatar = (slug: string) => {
  for (const extension of EXTENSIONS) {
    const relativePath = `${AVATAR_DIR}/${slug}.${extension}`;
    if (existsSync(join(process.cwd(), "public", relativePath))) return `/${relativePath}`;
  }
  return undefined;
};

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

/** Stable hue per person so the fallback avatars feel intentional, not random. */
const hueFor = (name: string) => [...name].reduce((hash, char) => (hash * 31 + char.charCodeAt(0)) % 360, 7);

type TestimonialAvatarProps = {
  testimonial: Pick<Testimonial, "slug" | "name">;
  size: number;
  className?: string;
};

export const TestimonialAvatar = ({ testimonial, size, className }: TestimonialAvatarProps) => {
  const src = findAvatar(testimonial.slug);
  const style = { width: size, height: size } satisfies CSSProperties;
  const ring = "shrink-0 rounded-full ring-2 ring-surface";

  if (src) {
    return (
      <Image
        src={src}
        alt=""
        width={size * 2}
        height={size * 2}
        style={style}
        className={cn(ring, "object-cover", className)}
      />
    );
  }

  const hue = hueFor(testimonial.name);
  return (
    <span
      aria-hidden="true"
      style={{
        ...style,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, oklch(0.72 0.13 ${hue}), oklch(0.5 0.16 ${(hue + 40) % 360}))`,
      }}
      className={cn(ring, "grid place-items-center font-semibold tracking-tight text-white", className)}
    >
      {initials(testimonial.name)}
    </span>
  );
};
