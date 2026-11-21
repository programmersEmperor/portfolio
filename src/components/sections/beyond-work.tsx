import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { socials } from "@/content/site";
import { SocialIcon } from "@/components/icons";
import { Spotlight } from "@/components/ui/spotlight";
import { Label, Section, SectionHeading } from "@/components/ui/section";

const packages = projects.filter((project) => project.category === "Open source");
const youtube = socials.find((social) => social.platform === "youtube");

export const BeyondWork = () => (
  <Section>
    <SectionHeading
      title="Sharing what I learn."
      accent="Open source and YouTube."
    />

    <div className="grid grid-cols-1 gap-px border-t border-border bg-border lg:grid-cols-[1.5fr_1fr]">
      <div className="bg-background">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3 md:px-8">
          <span aria-hidden="true" className="size-2 rounded-full bg-border-strong" />
          <Label>Published on npm</Label>
        </div>
        <ul className="divide-y divide-border">
          {packages.map((pkg) => (
            <li key={pkg.slug}>
              <Link
                href={`/projects/${pkg.slug}`}
                className="group flex items-start justify-between gap-6 px-5 py-6 transition-colors hover:bg-surface md:px-8"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-sm">
                    <span className="text-subtle select-none">$ </span>npm i{" "}
                    <span className="text-accent">{pkg.name}</span>
                  </p>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">{pkg.summary}</p>
                </div>
                <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-subtle transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {youtube ? (
        <Spotlight className="spotlight bg-background">
          <a
            href={youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full min-h-72 flex-col justify-between px-5 py-8 md:px-8"
          >
            <span className="grid size-10 place-items-center rounded-lg border border-border-strong bg-surface text-foreground">
              <SocialIcon platform="youtube" className="size-5" />
            </span>
            <div className="mt-10">
              <Label>YouTube</Label>
              <p className="mt-3 text-2xl font-medium tracking-tight">SaaS with Mutasim</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
                Building, shipping and scaling SaaS products — from the codebase to the cloud.
              </p>
              <p className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                {youtube.handle}
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </p>
            </div>
          </a>
        </Spotlight>
      ) : null}
    </div>
  </Section>
);
