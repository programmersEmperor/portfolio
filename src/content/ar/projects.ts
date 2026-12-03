import type { Project, SideProject } from "../types";

export const projects: readonly Project[] = [
  {
    slug: "maskapi",
    name: "MaskAPI",
    summary:
      "منصة مدعومة بالذكاء الاصطناعي تمكّن المطورين من بناء واجهات API من أي مصدر بيانات، واختبارها وإطلاقها جاهزة للاستخدام الفعلي، دون الحاجة إلى إعداد Backend.",
    category: "SaaS",
    role: "المؤسس · قائد الفريق الهندسي",
    year: "2025",
    accent: "#c9a227",
    featured: true,
    cover: {
      kind: "image",
      src: "/images/projects/maskapi.png",
      alt: "لافتة MaskAPI: Empower your projects with Mask API",
    },
    overview: [
      "يعني تطوير الواجهات البرمجية بالطريقة التقليدية اختيار أطر العمل، وكتابة الكود المتكرر، وتهيئة الخوادم، وإدارة النشر، وكل ذلك قبل إطلاق أول Endpoint. تزيل MaskAPI هذا العبء: يربط المطورون بيانات تجريبية أو قواعد بيانات أو خدمات خارجية، ويحصلون على واجهة برمجية تعمل خلال دقائق.",
      "أسست MaskAPI وقدت فريقًا من خمسة مهندسين لتصميم المنصة وبنائها، وعملت على المنتج والواجهات الأمامية والأنظمة الخلفية، وبنية Serverless التي تعمل عليها.",
    ],
    highlights: [
      {
        title: "بناء دون كود متكرر",
        description:
          "أنشئ الـ Endpoints من أي مصدر بيانات في واجهة واحدة، دون إطار عمل تتعلمه أو خادم تهيّئه.",
      },
      {
        title: "بيئة تطوير سحابية",
        description: "بيئة جاهزة للاستخدام في السحابة، بسلوك مطابق في التطوير والإنتاج.",
      },
      {
        title: "نشر بنقرة واحدة",
        description: "طوّر واجهاتك البرمجية واختبرها وانشرها دون التنقل بين الأدوات.",
      },
      {
        title: "Serverless من الأساس",
        description: "مبنية على بنية Serverless خفّضت تكاليف التشغيل بنسبة 45% مقارنةً بالإعداد السابق.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "AWS", "Serverless", "PostgreSQL", "GitHub Actions"],
    links: [{ kind: "live", label: "زيارة maskapi.dev", href: "https://maskapi.dev" }],
  },
  {
    slug: "lumofy",
    name: "Lumofy",
    summary:
      "منصة لإدارة المواهب وتجربة التعلّم مدعومة بالذكاء الاصطناعي، تساعد المؤسسات على تحديد القدرات وقياس الأداء وتنمية المهارات.",
    category: "Product",
    role: "مهندس واجهات أمامية",
    year: "2025 – 2026",
    accent: "#6d5dfc",
    featured: true,
    cover: {
      kind: "brand",
      monogram: "Lumofy",
      tagline: "الأداء · المهارات · الهيكل التنظيمي",
    },
    overview: [
      "Lumofy منصة مواهب للشركات (B2B) تستخدمها المؤسسات لإدارة دورات تقييم الأداء، ورسم خرائط المهارات، وفهم قدرات موظفيها.",
      "عملت على الواجهات الأمامية لعدة وحدات أساسية، مع التركيز على بنية قابلة لإعادة الاستخدام تتوسع مع المنتج، وعلى ميزات مدعومة بالذكاء الاصطناعي.",
    ],
    highlights: [
      {
        title: "إدارة الأداء",
        description:
          "إعداد دورات التقييم خطوة بخطوة، ومحرّك يدير سير العمل من البداية إلى النهاية، مع مواءمة الأهداف واحتساب الدرجات تلقائيًا بالذكاء الاصطناعي.",
      },
      {
        title: "إدارة المهارات",
        description:
          "خرائط مهارات منظّمة تعتمد على مجموعات جدارات مدعومة بالذكاء الاصطناعي، لتخطيط القوى العاملة بناءً على البيانات.",
      },
      {
        title: "إشعارات فورية",
        description:
          "الانتقال من التحديث الدوري (Polling) كل 10 ثوانٍ إلى Firebase Cloud Messaging، ما ألغى نحو 8,000 طلب API لكل مستخدم نشط يوميًا.",
      },
      {
        title: "Hooks مشتركة للبيانات",
        description:
          "صمّمت useFilterPaginatedList وhooks أخرى مرتبطة به، اعتُمدت في أكثر من 50 وحدة لتوحيد منطق القوائم والتصفية وتقسيم الصفحات.",
      },
    ],
    stack: ["React", "TypeScript", "Firebase Cloud Messaging", "REST APIs", "AI integrations"],
    links: [{ kind: "live", label: "زيارة lumofy.com", href: "https://lumofy.com" }],
  },
  {
    slug: "careio",
    name: "CareIO",
    summary:
      "منصة رعاية صحية مدعومة بالذكاء الاصطناعي، تضم مساعدًا طبيًا ذكيًا وحجز مواعيد ولوحة تحكم إدارية وتطبيقات للجوال.",
    category: "AI",
    role: "مهندس Full-Stack",
    year: "2023 – 2024",
    accent: "#0ea5a4",
    featured: true,
    cover: {
      kind: "brand",
      monogram: "CareIO",
      tagline: "مساعد ذكي · حجز المواعيد · لوحة تحكم",
    },
    overview: [
      "تربط CareIO المرضى بالأطباء عبر منصة واحدة: يتحدث المرضى مع وكيل طبي ذكي ويحجزون مواعيدهم، بينما يدير الأطباء والمسؤولون كل شيء من لوحة تحكم.",
      "تشمل المنصة موقعًا تسويقيًا، ولوحة تحكم إدارية مبنية بـ Next.js، وتطبيقات Flutter للأطباء والمرضى، ووكيل LLM مكتوبًا بـ Python ومتاحًا عبر واجهة API.",
    ],
    highlights: [
      {
        title: "وكيل طبي ذكي",
        description: "وكيل LLM يحاور المرضى حول أعراضهم، وتتصل به التطبيقات عبر API.",
      },
      {
        title: "لوحة تحكم إدارية",
        description: "لوحة تحكم مبنية بـ Next.js لإدارة المنصة وأطبائها ومواعيدها.",
      },
      {
        title: "تطبيقات الجوال",
        description: "تطبيقا Flutter منفصلان: أحدهما للأطباء والآخر للمرضى.",
      },
      {
        title: "صفحة هبوط محسّنة",
        description: "إعادة بناء للموقع التسويقي مع التركيز على الأداء.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Python", "LLM", "Flutter", "Tailwind CSS"],
    links: [
      { kind: "live", label: "الموقع", href: "https://optimize-careio-landing-page.vercel.app" },
      { kind: "live", label: "لوحة التحكم", href: "https://care-io-dashboard.vercel.app" },
      {
        kind: "source",
        label: "الكود المصدري",
        href: "https://github.com/programmersEmperor/CareIO-Dashboard",
      },
    ],
  },
  {
    slug: "ai-recruiter",
    name: "AI Recruiter",
    summary:
      "منصة مقابلات تعتمد على الصوت أولًا: وكلاء ذكاء اصطناعي يُعدّون مقابلات العمل ويُجرونها، ثم يقدّمون تقييمًا فوريًا بناءً على المحادثة.",
    category: "AI",
    role: "عمل فردي",
    year: "2025",
    accent: "#a78bfa",
    featured: true,
    cover: {
      kind: "image",
      src: "/images/projects/ai-recruiter.png",
      alt: "الصفحة الرئيسية لـ AI Recruiter: Get interview-ready with AI-powered practice and feedback",
      fit: "contain",
      background: "#0b0b0e",
    },
    overview: [
      "يساعد AI Recruiter المرشحين على الاستعداد للمقابلات عبر التحدث مع وكيل صوتي ذكي. تُولَّد المقابلات بحسب الدور الوظيفي، وتُجرى صوتيًا، ثم تُقيَّم مع ملاحظات تفصيلية ونص كامل للمحادثة.",
    ],
    highlights: [
      {
        title: "مقابلات مولّدة تلقائيًا",
        description: "مقابلات تُنشأ عند الطلب باستخدام مساعدي Vapi الصوتيين وGoogle Gemini.",
      },
      {
        title: "محادثات صوتية",
        description: "يجيب المرشحون بأصواتهم، ويرد الوكيل في الوقت الفعلي.",
      },
      {
        title: "تقييم فوري بالذكاء الاصطناعي",
        description: "ملاحظات ونصوص للمحادثات مبنية على المحادثة الفعلية.",
      },
      {
        title: "لوحة تحكم",
        description: "تتبّع كل مقابلة وارجع إليها في أي وقت، مع مصادقة عبر Firebase.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Vapi", "Google Gemini", "Firebase", "Tailwind CSS", "shadcn/ui", "Zod"],
    links: [
      { kind: "live", label: "عرض مباشر", href: "https://ai-recruiter-tawny.vercel.app" },
      { kind: "source", label: "الكود المصدري", href: "https://github.com/programmersEmperor/AI-Recruiter" },
    ],
  },
  {
    slug: "lingo",
    name: "Lingo",
    summary:
      "منصة SaaS لتعلّم اللغات بأسلوب ممتع يشبه الألعاب، تضم دروسًا تفاعلية وتتبعًا للتقدم واشتراكات ولوحة تحكم إدارية متكاملة.",
    category: "SaaS",
    role: "عمل فردي",
    year: "2024",
    accent: "#22c55e",
    featured: false,
    cover: {
      kind: "image",
      src: "/images/projects/lingo.jpg",
      alt: "شاشة درس في Lingo تسأل أي بطاقة تُظهر 'the man'",
      position: "left",
    },
    overview: [
      "Lingo منتج لتعلّم اللغات بُني من الصفر: دروس تفاعلية بأنواع أسئلة متعددة وتقييم فوري، إلى جانب كل ما يحتاجه منتج SaaS حقيقي من مصادقة ومدفوعات وإدارة للمحتوى.",
    ],
    highlights: [
      {
        title: "دروس تفاعلية",
        description: "أنواع أسئلة متعددة مع تقييم فوري ونظام محاولات (قلوب) وتتبع للتقدم.",
      },
      {
        title: "الاشتراكات",
        description: "خطط اشتراك مدعومة بـ Stripe ومدمجة في تجربة التعلّم.",
      },
      {
        title: "لوحة تحكم إدارية",
        description: "لوحة تحكم مبنية بـ React Admin لإدارة الدورات والوحدات والدروس والتحديات.",
      },
      {
        title: "طبقة بيانات حديثة",
        description: "Drizzle ORM على قاعدة Neon PostgreSQL من نوع Serverless، مع Clerk للمصادقة.",
      },
    ],
    stack: ["Next.js", "TypeScript", "Stripe", "Clerk", "Drizzle", "Neon PostgreSQL", "React Admin", "Zustand"],
    links: [
      { kind: "live", label: "عرض مباشر", href: "https://duolingo-saas.vercel.app" },
      { kind: "source", label: "الكود المصدري", href: "https://github.com/programmersEmperor/Learning-SaaS" },
    ],
  },
  {
    slug: "use-paginated-list-query",
    name: "use-paginated-list-query",
    summary:
      "React hook خفيف ومُعرّف الأنواع بالكامل للقوائم المقسّمة إلى صفحات: تصفية، وطلبات مؤجّلة (debounce)، وإعادة جلب تلقائية، وإلغاء للطلبات.",
    category: "Open source",
    role: "المطوّر والمسؤول عن الصيانة",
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
      "تحتوي كل لوحة تحكم تقريبًا على قائمة مقسّمة إلى صفحات وقابلة للتصفية، وتعيد كل الفرق تقريبًا كتابة منطق إدارة الحالة وتأجيل الطلبات وإلغائها نفسه. تجمع هذه الحزمة ذلك النمط في hook واحد مع استنتاج كامل للأنواع من دالة الجلب الخاصة بك.",
    ],
    highlights: [
      { title: "استنتاج الأنواع", description: "تُستنتج أنواع البيانات والمرشحات من دالة الجلب." },
      { title: "طلبات مؤجّلة", description: "تأجيل قابل للضبط يمنع طلبات API الزائدة." },
      { title: "إلغاء الطلبات", description: "تُلغى الطلبات القديمة تلقائيًا." },
      { title: "حالات جاهزة", description: "حالات التحميل والخطأ مدمجة مسبقًا." },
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
        label: "الكود المصدري",
        href: "https://github.com/programmersEmperor/use-paginated-list-query",
      },
    ],
  },
  {
    slug: "guard-condition",
    name: "guard-condition",
    summary:
      "عرض شرطي تصريحي في React: استبدل التعابير الثلاثية المتداخلة بمكوّنات Match وMatch.When وMatch.Default سهلة القراءة.",
    category: "Open source",
    role: "المطوّر والمسؤول عن الصيانة",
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
      "تنتهي حالات التحميل والفراغ وانعدام النتائج والقائمة عادةً بتعبير ثلاثي متداخل يصعب قراءته ويسهل أن يتعطّل. تحوّل guard-condition ذلك إلى ما يشبه switch في JSX يُقرأ من الأعلى إلى الأسفل: أول شرط مطابق هو الذي يُعرض، تمامًا مثل if / else if / else.",
    ],
    highlights: [
      { title: "دون أي اعتماديات", description: "ملف واحد صغير جدًا." },
      { title: "TypeScript أولًا", description: "تأتي مع تعريفات الأنواع الخاصة بها." },
      { title: "توافق واسع", description: "تعمل مع الإصدارات من React 16.8 حتى React 19." },
      { title: "مستقلة عن مكتبات الواجهات", description: "Ant Design أو MUI أو Chakra أو Tailwind أو HTML عادي." },
    ],
    stack: ["React", "TypeScript", "npm"],
    links: [
      { kind: "package", label: "npm", href: "https://www.npmjs.com/package/guard-condition" },
      { kind: "source", label: "الكود المصدري", href: "https://github.com/programmersEmperor/guard-condition" },
    ],
  },
];

/** The repositories pinned on the GitHub profile, in the same order. */
export const sideProjects: readonly SideProject[] = [
  {
    name: "use-paginated-list-query",
    description: "React hook لإدارة البيانات المقسّمة إلى صفحات، مع التصفية وإعادة الجلب تلقائيًا وحالات تحميل جاهزة.",
    href: "https://github.com/programmersEmperor/use-paginated-list-query",
    stack: ["React", "TypeScript"],
  },
  {
    name: "Mask-API",
    description: "منصة مدعومة بالذكاء الاصطناعي لإنشاء واجهات API بتقنية Serverless من أي مصدر بيانات، دون الحاجة إلى إعداد Backend.",
    href: "https://github.com/Mask-API/Mask-API",
    stack: ["AI", "Serverless"],
  },
  {
    name: "Learning-SaaS",
    description: "منصة SaaS لتعلّم اللغات بنيتها من الصفر، بدروس تفاعلية ممتعة تشبه الألعاب.",
    href: "https://github.com/programmersEmperor/Learning-SaaS",
    stack: ["Next.js", "TypeScript"],
  },
  {
    name: "AI-Recruiter",
    description: "وكيل صوتي ذكي يُعدّ مقابلات العمل ويُجريها صوتيًا.",
    href: "https://github.com/programmersEmperor/AI-Recruiter",
    stack: ["Next.js", "TypeScript"],
  },
  {
    name: "CareIO-LLM-AI-Agent",
    description: "وكيل طبي ذكي يحاور المرضى ويقترح تشخيصًا لحالتهم، ويمكن الوصول إليه عبر API.",
    href: "https://github.com/programmersEmperor/CareIO-LLM-AI-Agent",
    stack: ["Python", "LLM"],
  },
  {
    name: "guard-condition",
    description: "عرض شرطي تصريحي في React، يستبدل التعابير الثلاثية المتداخلة بـ Match وMatch.When وMatch.Default.",
    href: "https://github.com/programmersEmperor/guard-condition",
    stack: ["React", "TypeScript"],
  },
];
