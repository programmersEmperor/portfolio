import Link from "next/link";
import { ArrowUpRight, Package } from "lucide-react";
import { projects } from "@/content/projects";
import { socials } from "@/content/site";
import { SocialIcon } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Em, Section, SectionHeading } from "@/components/ui/section";

const packages = projects.filter((project) => project.category === "Open source");
const youtube = socials.find((social) => social.platform === "youtube");

export const BeyondWork = () => (
  <Section>
    <SectionHeading
      eyebrow="Beyond the day job"
      title={
        <>
          Sharing what I <Em>learn.</Em>
        </>
      }
      description="I publish the patterns I keep reaching for as open-source packages, and talk about building SaaS on YouTube."
    />

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
      <Reveal className="rounded-3xl border border-border bg-surface p-6 md:p-8">
        <p className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-subtle uppercase">
          <Package className="size-4" aria-hidden="true" /> Published on npm
        </p>
        <ul className="mt-5 divide-y divide-border">
          {packages.map((pkg) => (
            <li key={pkg.slug}>
              <Link href={`/projects/${pkg.slug}`} className="group flex items-start justify-between gap-6 py-5">
                <div>
                  <p className="font-mono text-[0.9375rem] font-medium group-hover:text-accent">{pkg.name}</p>
                  <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-muted">{pkg.summary}</p>
                </div>
                <ArrowUpRight className="mt-0.5 size-5 shrink-0 text-subtle transition-[color,transform] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </Link>
            </li>
          ))}
        </ul>
      </Reveal>

      {youtube ? (
        <Reveal className="h-full">
          <a
            href={youtube.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex h-full min-h-64 flex-col justify-between overflow-hidden rounded-3xl bg-[#0f0f10] p-6 text-white md:p-8"
          >
            <div
              aria-hidden="true"
              className="absolute -top-24 -right-24 size-72 rounded-full bg-[#ff0033]/30 blur-[80px] transition-opacity duration-500 group-hover:opacity-80"
            />
            <span className="relative grid size-12 place-items-center rounded-2xl bg-[#ff0033]">
              <SocialIcon platform="youtube" className="size-6" />
            </span>
            <div className="relative mt-10">
              <p className="font-mono text-xs tracking-[0.14em] text-white/50 uppercase">YouTube channel</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">SaaS with Mutasim</p>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/65">
                Building, shipping and scaling SaaS products — from the codebase to the cloud.
              </p>
              <p className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                {youtube.handle}
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </p>
            </div>
          </a>
        </Reveal>
      ) : null}
    </div>
  </Section>
);
