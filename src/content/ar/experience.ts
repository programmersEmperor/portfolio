import type { Certification, Education, Experience } from "../types";

export const experience: readonly Experience[] = [
  {
    company: "Lumofy",
    location: "البحرين · عن بُعد",
    url: "https://lumofy.com",
    period: "سبتمبر 2025 – مارس 2026",
    roles: [
      {
        title: "Frontend Engineer",
        period: "سبتمبر 2025 – مارس 2026",
        highlights: [
          "صمّمت React hooks قابلة لإعادة الاستخدام مثل useFilterPaginatedList، واعتُمدت في أكثر من 50 وحدة، فقلّلت تكرار الكود ووحّدت طريقة العمل.",
          "استبدلت التحديث الدوري (Polling) كل 10 ثوانٍ بخدمة Firebase Cloud Messaging، فوفّرت نحو 8,000 طلب API يوميًا لكل مستخدم نشط، وأتحت الإشعارات الفورية وإشعارات الخلفية.",
          "طوّرت ميزة إدارة الأداء: إعداد دورات التقييم خطوة بخطوة، ومحرّك يدير سير العمل من البداية إلى النهاية، مع مواءمة الأهداف واحتساب الدرجات تلقائيًا بالذكاء الاصطناعي.",
          "بنيت ميزة إدارة المهارات اعتمادًا على مجموعات جدارات مدعومة بالذكاء الاصطناعي، لتخطيط القوى العاملة بناءً على البيانات، إضافةً إلى أداة لإنشاء نماذج تقييم قابلة للتخصيص.",
          "طوّرت وحدتَي إدارة المواهب والتحليلات ضمن ميزة الهيكل التنظيمي، مع عرض مرئي لتوزيع الوظائف على المستويات الإدارية.",
        ],
      },
    ],
  },
  {
    company: "WaslAfaq",
    location: "صنعاء",
    period: "أكتوبر 2022 – أغسطس 2025",
    roles: [
      {
        title: "Senior Full-Stack Software Engineer",
        period: "أكتوبر 2024 – أغسطس 2025",
        highlights: [
          "قدت فريقًا من خمسة مهندسين لتصميم وبناء منصة جديدة لإطلاق واجهات API، فارتفعت الإنتاجية بنسبة 35%.",
          "قدت الانتقال إلى بنية Serverless، فانخفضت تكاليف التشغيل بنسبة 45%.",
          "بنيت مسارات CI/CD باستخدام GitHub Actions، فتقلّص زمن النشر بنسبة 22%.",
          "أدخلت منهجية Agile/Scrum وGitFlow وآلية منظمة لمراجعة الكود على GitHub، فزادت سرعة إنجاز العمل بنسبة 28% وارتفعت كفاءة المراجعات بنسبة 35%.",
        ],
      },
      {
        title: "Full-Stack Software Engineer",
        period: "أكتوبر 2023 – سبتمبر 2024",
        highlights: [
          "قلّصت زمن التحميل بنسبة 21% باستخدام SSR وSSG وISR في Next.js.",
          "رفعت درجات Lighthouse بنسبة 50% باستخدام Code Splitting وLazy Loading وParallel Routes والتخزين المؤقت.",
          "وجّهت المطورين الأقل خبرة، وقدت جهود نقل المعرفة داخل الفريق.",
        ],
      },
      {
        title: "Junior Full-Stack Developer",
        period: "أكتوبر 2022 – سبتمبر 2023",
        highlights: [
          "بنيت تطبيقات أحادية الصفحة باستخدام React وNode.js، ما رفع تفاعل المستخدمين بنسبة 11%.",
          "صمّمت مخططات قواعد البيانات والإجراءات المخزّنة واستعلامات SQL لتسريع جلب البيانات.",
          "حسّنت توافق الواجهات مع شاشات الجوال، ما رفع رضا مستخدمي الجوال بنسبة 10%.",
        ],
      },
    ],
  },
  {
    company: "Advance Skills Institute for Training",
    location: "عن بُعد · عمل حر",
    period: "يونيو 2022 – أغسطس 2022",
    roles: [
      {
        title: "Freelance Full-Stack Developer",
        period: "يونيو 2022 – أغسطس 2022",
        highlights: [
          "بنيت موقعًا إخباريًا متجاوبًا مُحسّنًا لمحركات البحث، ما زاد الزيارات العضوية بنسبة 56%.",
          "صمّمت نظامًا لمتابعة نتائج الطلاب بعد تسجيل الدخول، ما قلّل المراجعات الحضورية للسؤال عن النتائج بنسبة 72%.",
          "طوّرت نظامًا لمتابعة مدفوعات أولياء الأمور قلّل الخلافات حول المدفوعات بنسبة 60%.",
        ],
      },
    ],
  },
];

export const education: readonly Education[] = [
  {
    institution: "جامعة الرازي",
    credential: "بكالوريوس علوم الحاسوب",
    period: "2020 – 2024",
  },
  {
    institution: "Faculty Language Institute",
    credential: "دبلوم متقدم في اللغة الإنجليزية",
    period: "2018 – 2020",
  },
];

export const certifications: readonly Certification[] = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    shortName: "Solutions Architect",
    issuer: "Amazon Web Services",
    issued: "يوليو 2026",
    expires: "يوليو 2029",
    badge: {
      src: "/images/aws-saa-badge.svg",
      alt: "شارة AWS Certified Solutions Architect – Associate",
    },
    description:
      "تُثبت القدرة على تصميم حلول آمنة ومتينة انطلاقًا من متطلبات العملاء، وبناء أنظمة موزعة محكمة التصميم تتسم بقابلية التوسع والمرونة والكفاءة وتحمّل الأعطال.",
    domains: [
      "معماريات آمنة",
      "معماريات مرنة",
      "معماريات عالية الأداء",
      "معماريات محسّنة التكلفة",
    ],
    verifyUrl: process.env.NEXT_PUBLIC_CREDLY_AWS_SAA_URL || undefined,
  },
];
