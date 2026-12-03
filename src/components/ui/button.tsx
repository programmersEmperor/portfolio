import type { ComponentProps, ReactNode } from "react";
import { tv, type VariantProps } from "tailwind-variants";
import { Link } from "@/i18n/navigation";
import { isExternal } from "@/lib/utils";

export const buttonStyles = tv({
  base: "inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.96] disabled:pointer-events-none disabled:opacity-60 [&_svg]:size-4 [&_svg]:shrink-0",
  variants: {
    variant: {
      primary: "bg-foreground text-background hover:bg-foreground/85",
      secondary: "border border-border-strong bg-surface text-foreground hover:bg-surface-muted",
      ghost: "text-muted hover:bg-surface-muted hover:text-foreground",
    },
    size: {
      sm: "h-8 px-3",
      md: "h-10 px-4 has-[>svg:last-child]:pe-3.5",
    },
  },
  defaultVariants: { variant: "primary", size: "md" },
});

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "href"> &
  VariantProps<typeof buttonStyles> & {
    href: string;
    children: ReactNode;
  };

export const ButtonLink = ({ href, variant, size, className, children, ...props }: ButtonLinkProps) => {
  const external = isExternal(href) || href.endsWith(".pdf");

  return (
    <Link
      href={href}
      className={buttonStyles({ variant, size, className: className })}
      {...(external && !href.startsWith("mailto:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </Link>
  );
};
