import { JsonLd } from "@/components/json-ld";
import { profilePage } from "@/lib/structured-data";
import { site } from "@/content/site";
import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { Stats } from "@/components/sections/stats";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { AboutPreview } from "@/components/sections/about-preview";
import { Expertise } from "@/components/sections/expertise";
import { BeyondWork } from "@/components/sections/beyond-work";
import { Certifications } from "@/components/sections/certifications";
import { ContactCta } from "@/components/sections/contact-cta";
import { TestimonialsPreview } from "@/components/sections/testimonials-preview";

export default function HomePage() {
  return (
    <>
      <JsonLd data={profilePage("/", `${site.name} — ${site.role}`)} />
      <Hero />
      <TechMarquee />
      <FeaturedProjects />
      <Stats />
      <AboutPreview />
      <TestimonialsPreview />
      <Expertise showSkills={false} />
      <Certifications />
      <BeyondWork />
      <ContactCta />
    </>
  );
}
