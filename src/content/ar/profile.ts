import type { ImpactBar, Stat } from "../types";

export const stats: readonly Stat[] = [
  {
    value: "4+",
    label: "سنوات من الخبرة العملية",
    detail: "أطوّر منتجات بـ React وNext.js وNode.js منذ 2022.",
  },
  {
    value: "45%",
    label: "خفض في تكاليف التشغيل",
    detail: "بعد قيادة الانتقال إلى بنية Serverless.",
  },
  {
    value: "8k+",
    label: "طلب API أقل يوميًا",
    detail: "لكل مستخدم نشط، بعد استبدال التحديث الدوري بالإشعارات الفورية.",
  },
  {
    value: "5",
    label: "مهندسين قدتهم",
    detail: "وجّهت الفريق لبناء منصة API جديدة وإطلاقها من الألف إلى الياء.",
  },
];

/** Before/after figures from past roles (see ./experience.ts), drawn as bars in the hero panel. */
export const impactBars: readonly ImpactBar[] = [
  { label: "تكلفة التشغيل", change: "−45%", after: 55 },
  { label: "زمن النشر", change: "−22%", after: 78 },
  { label: "زمن تحميل الصفحات", change: "−21%", after: 79 },
];
