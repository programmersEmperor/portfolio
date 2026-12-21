import type { Capability, SkillGroup } from "../types";

export const capabilities: readonly Capability[] = [
  {
    icon: "layout",
    title: "Product frontends",
    description:
      "Fast, accessible React and Next.js interfaces with reusable patterns that keep large codebases consistent.",
  },
  {
    icon: "server",
    title: "APIs & backends",
    description:
      "Node.js and Express services, relational data modelling and clean, well-tested REST APIs.",
  },
  {
    icon: "cloud",
    title: "Cloud architecture",
    description:
      "Secure, highly available and cost-efficient AWS and serverless systems, shipped through CI/CD.",
  },
  {
    icon: "sparkles",
    title: "AI features",
    description:
      "LLM-powered features in Python and TypeScript — agents, voice assistants and LangChain workflows, local models on Ollama and fine-tuning with Unsloth.",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "Frontend",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Zustand", "MDX"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MySQL", "Prisma", "Drizzle", "OAuth / JWT"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS", "Serverless", "Docker", "GitHub Actions", "Vercel", "Sentry", "Checkly"],
  },
  {
    title: "AI",
    skills: ["Python", "LangChain", "Prompt engineering", "Ollama", "Unsloth", "LLM fine-tuning", "Voice agents"],
  },
  {
    title: "Quality",
    skills: ["Jest", "Playwright", "TDD / BDD", "Lighthouse", "Postman"],
  },
  {
    title: "Practices",
    skills: ["Clean Architecture", "SOLID", "Design patterns", "Agile / Scrum", "GitFlow", "Mentoring"],
  },
];
