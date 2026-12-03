import type { Certification, Education, Experience } from "../types";

export const experience: readonly Experience[] = [
  {
    company: "Lumofy",
    location: "Bahrain · Remote",
    url: "https://lumofy.com",
    period: "Sep 2025 – Mar 2026",
    roles: [
      {
        title: "Frontend Engineer",
        period: "Sep 2025 – Mar 2026",
        highlights: [
          "Designed reusable React hooks such as useFilterPaginatedList, adopted across 50+ modules to remove duplication and keep logic consistent.",
          "Replaced 10-second polling with Firebase Cloud Messaging, cutting ~8,000 API calls per active user each day and enabling real-time and background notifications.",
          "Engineered the Performance Management feature: a cycle-builder wizard and end-to-end workflow engine with AI-powered goal alignment and automated scoring.",
          "Built Skill Management on AI competency clusters for data-driven workforce planning, plus a Review Builder for customizable feedback templates.",
          "Engineered the talent-management and analytics modules of the Org Structure feature, visualizing hierarchical role distribution.",
        ],
      },
    ],
  },
  {
    company: "WaslAfaq",
    location: "Sana'a",
    period: "Oct 2022 – Aug 2025",
    roles: [
      {
        title: "Senior Full-Stack Software Engineer",
        period: "Oct 2024 – Aug 2025",
        highlights: [
          "Led a team of five to design and build a new platform for launching APIs, raising productivity by 35%.",
          "Led the move to a serverless architecture, reducing operational costs by 45%.",
          "Built CI/CD pipelines with GitHub Actions, reducing deployment time by 22%.",
          "Introduced Agile/Scrum, GitFlow and a structured GitHub review process — 28% faster delivery and 35% more efficient code reviews.",
        ],
      },
      {
        title: "Full-Stack Software Engineer",
        period: "Oct 2023 – Sep 2024",
        highlights: [
          "Cut load times by 21% with Next.js SSR, SSG and ISR.",
          "Raised Lighthouse scores by 50% through code-splitting, lazy loading, parallel routes and caching.",
          "Mentored less experienced developers and led knowledge transfer.",
        ],
      },
      {
        title: "Junior Full-Stack Developer",
        period: "Oct 2022 – Sep 2023",
        highlights: [
          "Built single-page applications with React and Node.js, lifting user engagement by 11%.",
          "Designed database schemas, stored procedures and SQL queries for faster data retrieval.",
          "Improved mobile responsiveness, raising mobile user satisfaction by 10%.",
        ],
      },
    ],
  },
  {
    company: "Advance Skills Institute for Training",
    location: "Remote · Freelance",
    period: "Jun 2022 – Aug 2022",
    roles: [
      {
        title: "Freelance Full-Stack Developer",
        period: "Jun 2022 – Aug 2022",
        highlights: [
          "Built a responsive news site with on-page SEO, driving a 56% increase in organic traffic.",
          "Architected an authenticated Student Results Tracker, reducing in-person result inquiries by 72%.",
          "Developed a Parent Payment Tracker that cut payment-related disputes by 60%.",
        ],
      },
    ],
  },
];

export const education: readonly Education[] = [
  {
    institution: "Al-Razi University",
    credential: "B.Sc. Computer Science",
    period: "2020 – 2024",
  },
  {
    institution: "Faculty Language Institute",
    credential: "Advanced English Diploma",
    period: "2018 – 2020",
  },
];

export const certifications: readonly Certification[] = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    shortName: "Solutions Architect",
    issuer: "Amazon Web Services",
    issued: "Jul 2026",
    expires: "Jul 2029",
    badge: {
      src: "/images/aws-saa-badge.svg",
      alt: "AWS Certified Solutions Architect – Associate badge",
    },
    description:
      "Validates the ability to design secure, robust solutions from customer requirements, and to build well-architected distributed systems that are scalable, resilient, efficient and fault-tolerant.",
    domains: [
      "Secure architectures",
      "Resilient architectures",
      "High-performing architectures",
      "Cost-optimized architectures",
    ],
    verifyUrl: process.env.NEXT_PUBLIC_CREDLY_AWS_SAA_URL || undefined,
  },
];
