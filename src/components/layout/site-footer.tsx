import Link from "next/link";
import { navigation, site, socials } from "@/content/site";
import { SocialIcon } from "@/components/icons";
import { Logo } from "./logo";

export const SiteFooter = () => (
  <footer className="border-t border-border">
    <div className="container-page grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
      <div className="space-y-4">
        <Logo />
        <p className="max-w-xs text-sm leading-relaxed text-muted">
          {site.role}. {site.credential}.
        </p>
      </div>

      <nav aria-label="Footer">
        <p className="mb-3 font-mono text-xs tracking-[0.14em] text-subtle uppercase">Pages</p>
        <ul className="space-y-2 text-sm">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-muted transition-colors hover:text-foreground">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div>
        <p className="mb-3 font-mono text-xs tracking-[0.14em] text-subtle uppercase">Elsewhere</p>
        <ul className="space-y-2 text-sm">
          {socials.map((social) => (
            <li key={social.platform}>
              <a
                href={social.href}
                {...(social.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
              >
                <SocialIcon platform={social.platform} className="size-3.5" />
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="container-page border-t border-border py-6 text-xs text-subtle">
      <p>
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </p>
    </div>
  </footer>
);
