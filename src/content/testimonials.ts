import type { Testimonial } from "./types";

export const recommendationsUrl =
  "https://www.linkedin.com/in/mutasim-al-mualimi/details/recommendations/";

/**
 * LinkedIn recommendations, copied verbatim. Ordered by weight; `featured` gets the editorial treatment.
 * The testimonials section stays hidden while this list is empty.
 */
export const testimonials: readonly Testimonial[] = [
  {
    slug: "shehab-beram",
    name: "Shehab Beram",
    role: "Head of Product at Lumofy",
    relationshipType: "senior",
    relationship: "Senior to Mutasim at Lumofy",
    date: "Mar 2026",
    highlight: "Mutasim operates like a product builder.",
    featured: true,
    quote: `I had the chance to work closely with Mutasim at Lumofy, and I can confidently say he’s not your typical Senior Frontend Engineer.

He played a key role in building core product initiatives like Performance Management 2.0. But what stood out was how he thinks. Mutasim operates like a product builder. He challenges ideas, contributes to product direction, and always looks at impact, not just tickets.

He’s also deeply AI-driven. He actively uses agents and modern tooling to move faster, experiment smarter, and push the quality of his work beyond the standard frontend scope.

What I respect most is his mindset toward the team. He consistently shares knowledge, brings in new frontend technologies, and elevates the people around him. He truly grows the team.

If you’re looking for someone who blends strong engineering with product thinking and ownership, Mutasim is a solid bet.`,
  },
  {
    slug: "ahmad-elsayed",
    name: "Ahmad ElSayed",
    role: "Senior Full Stack Engineer at Lumofy",
    relationshipType: "manager",
    relationship: "Managed Mutasim directly",
    date: "Nov 2025",
    highlight: "a strong passion for writing clean code",
    quote:
      "Mutasim is an exceptionally dedicated engineer with a strong passion for writing clean code. He continuously seeks to improve his skills and approaches challenges with curiosity and commitment. His drive and focus on craftsmanship make him a valuable team member, and I’m confident his abilities will continue to grow rapidly.",
  },
  {
    slug: "haitham-aleryani",
    name: "Haitham Aleryani",
    role: "Senior Frontend Engineer at Muvi Cinemas",
    relationshipType: "peer",
    relationship: "Worked with Mutasim on the same team",
    date: "Aug 2025",
    highlight: "Working with Mutasim is truly a win",
    quote:
      "Usually teams hold different mindsets and ways of thinking we all know that. But with Mutasim, it goes beyond. He contributes more than expected with his friendly nature and dedicated attitude, combined with astonishing performance and creative, out-of-the-box thinking. Working with Mutasim is truly a win, for the things you can learn and gain from his presence. I loved the opportunity to work with him, and I envy the team that will have him in the future",
  },
  {
    slug: "moses-oderinde",
    name: "Moses Oderinde",
    role: "Software Engineer",
    relationshipType: "peer",
    relationship: "Worked with Mutasim on the same team",
    date: "Nov 2025",
    highlight: "transforming complex designs into quick, accessible, and maintainable user interfaces",
    quote:
      "Mutasim is an exceptional Frontend Developer who specializes in transforming complex designs into quick, accessible, and maintainable user interfaces. He is highly dependable, skilled, and a joy to collaborate with.",
  },
  {
    slug: "assma-benmussa",
    name: "Assma Benmussa",
    role: "Full-Stack Software Engineer",
    relationshipType: "peer",
    relationship: "Worked with Mutasim on the same team",
    date: "Mar 2026",
    highlight: "continuously looking for ways to optimize processes and remove redundancies in the codebase",
    quote:
      "Mutasim and I got started at Lumofy one day apart, and having him along for the journey has been very fun! Mutasim is the type of person who is continuously looking for ways to optimize processes and remove redundancies in the codebase. He has contributed very positively towards Lumofy's mission. I am pretty confident that he will continue along a path to becoming an impressive engineer.",
  },
  {
    slug: "aleah-alshmairi",
    name: "Aleah Alshmairi",
    role: "Full Stack Software Engineer & Assistant Lecturer",
    relationshipType: "peer",
    relationship: "Worked with Mutasim on the same team",
    date: "Jul 2025",
    highlight: "one of the most talented and dedicated developers I’ve ever met",
    quote:
      "I had the pleasure of working with Mutasim Al-Mualimi on several projects, and I can confidently say that they are one of the most talented and dedicated developers I’ve ever met. Their ability to write clean, efficient, and scalable code is outstanding, and they consistently deliver high-quality solutions within deadlines.",
  },
  {
    slug: "abdulrahman-al-tayeb",
    name: "Abdulrahman Al-Tayeb",
    role: "Full-Stack Engineer at Lumofy",
    relationshipType: "partner",
    relationship: "Worked with Mutasim at a different company",
    date: "Jul 2025",
    highlight: "a strong grasp of SEO and a knack for building thoughtful, effective features",
    quote:
      "Mutasim is a talented full stack engineer with a strong grasp of SEO and a knack for building thoughtful, effective features. His ability to balance clean, maintainable code with strategies that drive real visibility makes him a valuable asset to any project. Highly recommended.",
  },
];

export const relationshipLabels = {
  manager: "Managed me",
  senior: "Senior leader",
  peer: "Teammate",
  partner: "Partner",
} as const;

export const featuredTestimonial = testimonials.find((testimonial) => testimonial.featured) ?? testimonials[0];

export const otherTestimonials = testimonials.filter((testimonial) => testimonial !== featuredTestimonial);
