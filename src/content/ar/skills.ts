import type { Capability, SkillGroup } from "../types";

export const capabilities: readonly Capability[] = [
  {
    icon: "layout",
    title: "واجهات المنتجات",
    description:
      "واجهات React وNext.js سريعة وسهلة الوصول، بأنماط قابلة لإعادة الاستخدام تحافظ على اتساق المشاريع الكبيرة.",
  },
  {
    icon: "server",
    title: "الواجهات البرمجية والأنظمة الخلفية",
    description:
      "خدمات Node.js وExpress، وتصميم قواعد البيانات العلائقية، وواجهات REST API منظّمة ومختبَرة جيدًا.",
  },
  {
    icon: "cloud",
    title: "البنية السحابية",
    description:
      "أنظمة AWS وServerless آمنة وعالية التوافر وبتكلفة مدروسة، تُنشر عبر CI/CD.",
  },
  {
    icon: "sparkles",
    title: "ميزات الذكاء الاصطناعي",
    description:
      "ميزات مدعومة بالنماذج اللغوية الكبيرة باستخدام Python وTypeScript: وكلاء ذكيون ومساعدون صوتيون وسير عمل مبنية على LangChain، وتشغيل النماذج محليًا عبر Ollama، وضبطها الدقيق باستخدام Unsloth.",
  },
];

export const skillGroups: readonly SkillGroup[] = [
  {
    title: "الواجهات الأمامية",
    skills: ["TypeScript", "React", "Next.js", "Tailwind CSS", "shadcn/ui", "Zustand", "MDX"],
  },
  {
    title: "الأنظمة الخلفية",
    skills: ["Node.js", "Express", "REST APIs", "PostgreSQL", "MySQL", "Prisma", "Drizzle", "OAuth / JWT"],
  },
  {
    title: "السحابة وDevOps",
    skills: ["AWS", "Serverless", "Docker", "GitHub Actions", "Vercel", "Sentry", "Checkly"],
  },
  {
    title: "الذكاء الاصطناعي",
    skills: ["Python", "LangChain", "هندسة الأوامر", "Ollama", "Unsloth", "الضبط الدقيق للنماذج اللغوية", "المساعدات الصوتية الذكية"],
  },
  {
    title: "الجودة والاختبار",
    skills: ["Jest", "Playwright", "TDD / BDD", "Lighthouse", "Postman"],
  },
  {
    title: "منهجيات العمل",
    skills: ["Clean Architecture", "SOLID", "أنماط التصميم", "Agile / Scrum", "GitFlow", "الإرشاد التقني"],
  },
];
