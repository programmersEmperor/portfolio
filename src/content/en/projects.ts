import type { Project, SideProject } from "../types";

export const projects: readonly Project[] = [
  {
    slug: "maskapi",
    name: "MaskAPI",
    summary:
      "An AI-powered platform that lets developers build, test and launch production-ready APIs from any data source — without backend setup.",
    category: "SaaS",
    role: "Founder · Engineering lead",
    year: "2025",
    accent: "#c9a227",
    featured: true,
    cover: {
      kind: "image",
      src: "/images/projects/maskapi.png",
      alt: "MaskAPI banner: Empower your projects with Mask API",
    },
    overview: [
      "Traditional API development means picking frameworks, writing boilerplate, configuring servers and managing deployments before shipping a single endpoint. MaskAPI removes that work: developers connect mock data, databases or third-party services and get a live API in minutes.",
      "I founded MaskAPI and led a team of five engineers to design and build the platform, working across product, frontend, backend and the serverless infrastructure that runs it.",
    ],
    highlights: [
      {
        title: "Build without boilerplate",
        description:
          "Create endpoints from any data source in one interface — no framework to learn and no server to configure.",
      },
      {
        title: "Cloud development environment",
        description:
          "A ready-to-use environment in the cloud, with identical behaviour in development and production.",
      },
      {
        title: "One-click deployment",
        description: "Develop, test and deploy APIs without switching between tools.",
      },
      {
        title: "Serverless by design",
        description:
          "Built on a serverless architecture that cut operational costs by 45% compared with the previous setup.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "AWS", "Serverless", "PostgreSQL", "GitHub Actions"],
    links: [{ kind: "live", label: "Visit maskapi.dev", href: "https://maskapi.dev" }],
  },
  {
    slug: "lumofy",
    name: "Lumofy",
    summary:
      "An AI-powered talent management and learning experience platform that helps organizations define capabilities, measure performance and grow skills.",
    category: "Product",
    role: "Frontend Engineer",
    year: "2025 – 2026",
    accent: "#6d5dfc",
    featured: true,
    cover: {
      kind: "brand",
      monogram: "Lumofy",
      tagline: "Performance · Skills · Org structure",
    },
    overview: [
      "Lumofy is a B2B talent platform used by organizations to run performance cycles, map skills and understand their workforce.",
      "I worked on the frontend of several core modules, focusing on reusable architecture that scaled across the product and on features powered by AI.",
    ],
    highlights: [
      {
        title: "Performance Management",
        description:
          "A cycle-builder wizard and end-to-end workflow engine with AI-powered goal alignment and automated scoring.",
      },
      {
        title: "Skill Management",
        description:
          "Structured skill mapping on top of AI competency clusters for data-driven workforce planning.",
      },
      {
        title: "Real-time notifications",
        description:
          "Moved from 10-second polling to Firebase Cloud Messaging, removing ~8,000 API calls per active user per day.",
      },
      {
        title: "Shared data hooks",
        description:
          "Designed useFilterPaginatedList and related hooks, adopted across 50+ modules for consistent list, filter and pagination logic.",
      },
    ],
    stack: ["React", "TypeScript", "Firebase Cloud Messaging", "REST APIs", "AI integrations"],
    links: [{ kind: "live", label: "Visit lumofy.com", href: "https://lumofy.com" }],
  },
  {
    slug: "careio",
    name: "CareIO",
    summary:
      "An AI-powered healthcare platform with an AI medical assistant, appointment booking, a management dashboard and mobile apps.",
    category: "AI",
    role: "Full-stack engineer",
    year: "2023 – 2024",
    accent: "#0ea5a4",
    featured: true,
    cover: {
      kind: "brand",
      monogram: "CareIO",
      tagline: "AI assistant · Booking · Dashboard",
    },
    overview: [
      "CareIO connects patients and doctors through one platform: patients chat with an AI medical agent and book appointments, while doctors and administrators manage everything from a dashboard.",
      "The platform spans a marketing website, a Next.js admin dashboard, Flutter apps for doctors and patients, and a Python LLM agent exposed through an API.",
    ],
    highlights: [
      {
        title: "AI medical agent",
        description:
          "An LLM agent that talks with patients about their symptoms, exposed through an API endpoint for the apps.",
      },
      {
        title: "Admin dashboard",
        description: "A Next.js dashboard for controlling the platform, its doctors and appointments.",
      },
      {
        title: "Mobile apps",
        description: "Separate Flutter apps for doctors and for patients.",
      },
      {
        title: "Optimized landing page",
        description: "A performance-focused rebuild of the marketing website.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Python", "LLM", "Flutter", "Tailwind CSS"],
    links: [
      { kind: "live", label: "Website", href: "https://optimize-careio-landing-page.vercel.app" },
      { kind: "live", label: "Dashboard", href: "https://care-io-dashboard.vercel.app" },
      {
        kind: "source",
        label: "Source",
        href: "https://github.com/programmersEmperor/CareIO-Dashboard",
      },
    ],
  },
  {
    slug: "ai-recruiter",
    name: "AI Recruiter",
    summary:
      "A voice-first interview platform: AI agents generate and conduct job interviews, then give instant feedback from the conversation.",
    category: "AI",
    role: "Solo build",
    year: "2025",
    accent: "#a78bfa",
    featured: true,
    cover: {
      kind: "image",
      src: "/images/projects/ai-recruiter.png",
      alt: "AI Recruiter landing page: Get interview-ready with AI-powered practice and feedback",
      fit: "contain",
      background: "#0b0b0e",
    },
    overview: [
      "AI Recruiter helps candidates prepare for interviews by talking to an AI voice agent. Interviews are generated for a role, conducted by voice, and scored with detailed feedback and a transcript.",
    ],
    highlights: [
      {
        title: "Generated interviews",
        description: "Interviews created on demand with Vapi voice assistants and Google Gemini.",
      },
      {
        title: "Voice conversations",
        description: "Candidates answer out loud; the agent responds in real time.",
      },
      {
        title: "Instant AI feedback",
        description: "Feedback and transcripts based on the actual conversation.",
      },
      {
        title: "Dashboard",
        description: "Track and revisit every interview, with Firebase authentication.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Vapi", "Google Gemini", "Firebase", "Tailwind CSS", "shadcn/ui", "Zod"],
    links: [
      { kind: "live", label: "Live demo", href: "https://ai-recruiter-tawny.vercel.app" },
      { kind: "source", label: "Source", href: "https://github.com/programmersEmperor/AI-Recruiter" },
    ],
  },
  {
    slug: "lingo",
    name: "Lingo",
    summary:
      "A gamified language-learning SaaS with interactive lessons, progress tracking, subscriptions and a full admin dashboard.",
    category: "SaaS",
    role: "Solo build",
    year: "2024",
    accent: "#22c55e",
    featured: false,
    cover: {
      kind: "image",
      src: "/images/projects/lingo.jpg",
      alt: "Lingo lesson screen asking which card shows 'the man'",
      position: "left",
    },
    overview: [
      "Lingo is a language-learning product built from the ground up: interactive lessons with different question types and instant feedback, plus everything a real SaaS needs — authentication, payments and content management.",
    ],
    highlights: [
      {
        title: "Interactive lessons",
        description: "Multiple question types with instant feedback, hearts and progress.",
      },
      {
        title: "Subscriptions",
        description: "Stripe-powered plans integrated into the learning experience.",
      },
      {
        title: "Admin dashboard",
        description: "React Admin dashboard for courses, units, lessons and challenges.",
      },
      {
        title: "Modern data layer",
        description: "Drizzle ORM on Neon serverless PostgreSQL, with Clerk for authentication.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "Clerk", "Drizzle", "Neon PostgreSQL", "React Admin", "Zustand"],
    links: [
      { kind: "live", label: "Live demo", href: "https://duolingo-saas.vercel.app" },
      { kind: "source", label: "Source", href: "https://github.com/programmersEmperor/Learning-SaaS" },
    ],
  },
  {
    slug: "use-paginated-list-query",
    name: "use-paginated-list-query",
    summary:
      "A lightweight, fully typed React hook for paginated lists — filtering, debounced requests, auto-refetch and request cancellation.",
    category: "Open source",
    role: "Author & maintainer",
    year: "2025",
    accent: "#3b6cf6",
    featured: false,
    cover: {
      kind: "code",
      filename: "users-page.tsx",
      code: `const { data, loading, setFilters } =
  usePaginatedList(fetchUsers, {
    initialFilters: { role: "admin" },
  });`,
    },
    overview: [
      "Almost every dashboard has a paginated, filterable list — and almost every team rewrites the same state, debounce and cancellation logic. This package packages that pattern into one hook with full type inference from your fetch function.",
    ],
    highlights: [
      { title: "Type inference", description: "Data and filter types flow from your fetch method." },
      { title: "Debounced requests", description: "Configurable debounce prevents excess API calls." },
      { title: "Request cancellation", description: "Stale requests are aborted automatically." },
      { title: "Built-in states", description: "Loading and error states out of the box." },
    ],
    stack: ["React", "TypeScript", "npm"],
    links: [
      {
        kind: "package",
        label: "npm",
        href: "https://www.npmjs.com/package/@mutasimalmu/use-paginated-list-query",
      },
      {
        kind: "source",
        label: "Source",
        href: "https://github.com/programmersEmperor/use-paginated-list-query",
      },
    ],
  },
  {
    slug: "guard-condition",
    name: "guard-condition",
    summary:
      "Declarative conditional rendering for React — replace nested ternaries with readable Match, Match.When and Match.Default.",
    category: "Open source",
    role: "Author & maintainer",
    year: "2026",
    accent: "#f97316",
    featured: false,
    cover: {
      kind: "code",
      filename: "goals.tsx",
      code: `<Match>
  <Match.When condition={isLoading}>
    <Spinner />
  </Match.When>
  <Match.Default>{list}</Match.Default>
</Match>`,
    },
    overview: [
      "Loading, empty, no-results and list states usually end up as a nested ternary that's hard to read and easy to break. guard-condition turns it into a top-to-bottom switch for JSX: the first match wins, just like if / else if / else.",
    ],
    highlights: [
      { title: "Zero dependencies", description: "A single tiny file." },
      { title: "TypeScript first", description: "Ships with its own type definitions." },
      { title: "Wide compatibility", description: "Works with React 16.8 through React 19." },
      { title: "UI-library agnostic", description: "Ant Design, MUI, Chakra, Tailwind or plain HTML." },
    ],
    stack: ["React", "TypeScript", "npm"],
    links: [
      { kind: "package", label: "npm", href: "https://www.npmjs.com/package/guard-condition" },
      { kind: "source", label: "Source", href: "https://github.com/programmersEmperor/guard-condition" },
    ],
  },
];

/** The repositories pinned on the GitHub profile, in the same order. */
export const sideProjects: readonly SideProject[] = [
  {
    name: "use-paginated-list-query",
    description: "A React hook for paginated data, with filters, automatic refetching and built-in loading states.",
    href: "https://github.com/programmersEmperor/use-paginated-list-query",
    stack: ["React", "TypeScript"],
  },
  {
    name: "Mask-API",
    description: "An AI-powered platform for creating production-ready serverless APIs from any data source, without backend setup.",
    href: "https://github.com/Mask-API/Mask-API",
    stack: ["AI", "Serverless"],
  },
  {
    name: "Learning-SaaS",
    description: "A language-learning SaaS built from the ground up, with interactive, gamified lessons.",
    href: "https://github.com/programmersEmperor/Learning-SaaS",
    stack: ["Next.js", "TypeScript"],
  },
  {
    name: "AI-Recruiter",
    description: "An AI voice agent that creates job interviews and conducts them by voice.",
    href: "https://github.com/programmersEmperor/AI-Recruiter",
    stack: ["Next.js", "TypeScript"],
  },
  {
    name: "CareIO-LLM-AI-Agent",
    description: "A medical AI agent that suggests diagnoses by chatting with patients, exposed through an API endpoint.",
    href: "https://github.com/programmersEmperor/CareIO-LLM-AI-Agent",
    stack: ["Python", "LLM"],
  },
  {
    name: "guard-condition",
    description: "Declarative conditional rendering for React: replaces nested ternaries with Match, Match.When and Match.Default.",
    href: "https://github.com/programmersEmperor/guard-condition",
    stack: ["React", "TypeScript"],
  },
];
