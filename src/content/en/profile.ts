import type { ImpactBar, Stat } from "../types";

export const stats: readonly Stat[] = [
  {
    value: "4+",
    label: "Years in production",
    detail: "Shipping React, Next.js and Node.js products since 2022.",
  },
  {
    value: "45%",
    label: "Lower operating cost",
    detail: "After leading the move to a serverless architecture.",
  },
  {
    value: "8k+",
    label: "API calls saved daily",
    detail: "Per active user, by replacing polling with push notifications.",
  },
  {
    value: "5",
    label: "Engineers led",
    detail: "Mentored a team to ship a new API platform end to end.",
  },
];

/** Before/after figures from past roles (see ./experience.ts), drawn as bars in the hero panel. */
export const impactBars: readonly ImpactBar[] = [
  { label: "Operating cost", change: "−45%", after: 55 },
  { label: "Deployment time", change: "−22%", after: 78 },
  { label: "Page load time", change: "−21%", after: 79 },
];
