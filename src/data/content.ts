export type Lang = 'fa' | 'en';

export interface ProjectItem {
  id: 'daria' | 'uhis' | 'dibadin' | 'xenterra';
  index: string;
  industry: string;
  title: string;
  titleEn?: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  tag: string;
  poster: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  desc: string;
  image: string;
}

export interface ApproachItem {
  num: string;
  title: string;
  desc: string;
}

export interface TeamMember {
  index: string;
  name: string;
  role: string;
  handle: string;
  photo: string;
}

export interface SiteContent {
  metaTitle: string;
  nav: {
    work: string;
    services: string;
    approach: string;
    team: string;
    contact: string;
    toggleLabel: string;
    toggleAria: string;
  };
  hero: {
    studioLabel: string;
    statusLabel: string;
    lead: string;
    cta: string;
  };
  work: {
    eyebrow: string;
    headingSans: string;
    headingSerif: string;
    headingFa: string;
    items: ProjectItem[];
  };
  services: {
    items: ServiceItem[];
  };
  approach: {
    eyebrow: string;
    headingSans: string;
    headingSerif: string;
    headingFa: string;
    items: ApproachItem[];
    folderLabel: string;
    folderSublabel: string;
    folderHint: string;
    folderItems: string[];
  };
  teamSection: {
    eyebrow: string;
    headingSans: string;
    headingSerif: string;
    headingFa: string;
    subtitle: string;
    ctaLabel: string;
    members: TeamMember[];
  };
  footer: {
    note: string;
    whatsappBtn: string;
    emailBtn: string;
    copyright: string;
    backToTop: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  fa: {
    metaTitle: 'NetVision Studio — استودیو طراحی و مهندسی وب نت‌ویژن',
    nav: {
      work: 'نمونه‌ها',
      services: 'سرویس‌ها',
      approach: 'اپروچ',
      team: 'تیم ما',
      contact: 'شروع پروژه',
      toggleLabel: 'EN',
      toggleAria: 'Switch to English',
    },
    hero: {
      studioLabel: 'استودیوی مستقل طراحی و مهندسی وب',
      statusLabel: 'آماده پذیرش پروژه',
      lead: 'وب‌سایت، کاتالوگ هوشمند و زیرساخت فروش برای برندهایی که نمی‌خواهند شبیه بقیه باشند.',
      cta: 'مشاهده نمونه‌کارها',
    },
    work: {
      eyebrow: 'پروژه‌های منتخب',
      headingSans: 'Selected',
      headingSerif: 'Works',
      headingFa: 'نمونه‌کارهای شاخص',
      items: [
        {
          id: 'daria',
          index: '۰۱',
          industry: 'مکمل‌های تغذیه‌ای و ورزشی',
          title: 'داریا سپهر سلامت',
          description:
            '۲۷ برابر افزایش سرعت سایت + طراحی موتور اختصاصی گردونه شانس و سیستم جذب لید نمایشگاهی (۵۷ ریلیز و ۲۷ تست خودکار).',
          metricValue: '۲۷×',
          metricLabel: 'افزایش سرعت بارگذاری · ۵۷ ریلیز · ۲۷ تست خودکار',
          tag: 'PERFORMANCE / LEAD ENGINE',
          poster: './assets/work-daria.webp',
        },
        {
          id: 'uhis',
          index: '۰۲',
          industry: 'تجهیزات پزشکی و سلامت شنوایی',
          title: 'دویومد / کلینیک‌های بین‌المللی UHIS',
          description:
            'پلتفرم ۴ زبانه (فارسی، انگلیسی، عربی، ترکی) همراه با شبیه‌ساز صوتی کم‌شنوایی و ویزارد نوبت‌دهی چندکلینیکه.',
          metricValue: '۴ زبان',
          metricLabel: 'شبیه‌ساز صوتی تعاملی · نوبت‌دهی چندکلینیکه',
          tag: 'FA · EN · AR · TR / AUDIO SIM',
          poster: './assets/work-uhis.webp',
        },
        {
          id: 'dibadin',
          index: '۰۳',
          industry: 'تجهیزات تخصصی شبکه و IT',
          title: 'سامانه هوشمند دیبادین',
          description:
            'معماری فروشگاه B2B برای بیش از ۶۰۰ قلم کالای تخصصی با سیستم انبارداری و فیلتر هوشمند.',
          metricValue: '+۶۰۰',
          metricLabel: 'قلم کالای تخصصی · انبارداری و فیلتر هوشمند B2B',
          tag: 'B2B CATALOG / 600+ SKUS',
          poster: './assets/work-dibadin.webp',
        },
        {
          id: 'xenterra',
          index: '۰۴',
          industry: 'انرژی خورشیدی و تجهیزات صنعتی',
          title: 'زنتررا سولار',
          titleEn: '(Xenterra Solar)',
          description: 'معماری کاتالوگ مهندسی و ماتریس قیمت‌گذاری بین‌المللی B2B.',
          metricValue: 'B2B',
          metricLabel: 'کاتالوگ مهندسی · ماتریس قیمت‌گذاری بین‌المللی',
          tag: 'ENGINEERING MATRIX / GLOBAL',
          poster: './assets/work-xenterra.webp',
        },
      ],
    },
    services: {
      items: [
        {
          num: '۰۱',
          title: 'طراحی و بازسازی سایت',
          desc: 'وب‌سایت اختصاصی برای شرکت‌های B2B، سلامت و برندهای لوکس.',
          image: './assets/stamp-1.webp',
        },
        {
          num: '۰۲',
          title: 'شتاب‌دهی و بهینه‌سازی سرعت',
          desc: 'رفع ریشه‌ای کندی سرور و وردپرس برای جلوگیری از ریزش مشتری.',
          image: './assets/stamp-2.webp',
        },
        {
          num: '۰۳',
          title: 'کاتالوگ هوشمند صنعتی (B2B)',
          desc: 'ساختاردهی صدها کالا با فیلتر تخصصی و مدیریت موجودی.',
          image: './assets/stamp-3.webp',
        },
        {
          num: '۰۴',
          title: 'ابزارهای کمپینی و نمایشگاهی',
          desc: 'گردونه شانس، ویزارد تست آنلاین و سیستم جذب لید پیامکی.',
          image: './assets/stamp-4.webp',
        },
        {
          num: '۰۵',
          title: 'وب‌سایت چندزبانه و صادراتی',
          desc: 'معماری استاندارد فارسی، انگلیسی، عربی و ترکی بدون به‌هم‌ریختگی.',
          image: './assets/stamp-2.webp',
        },
        {
          num: '۰۶',
          title: 'پشتیبانی و توسعه ماهانه',
          desc: 'تیم فنی اختصاصی با سقف ساعت شفاف و گزارش تحویل منظم.',
          image: './assets/stamp-3.webp',
        },
      ],
    },
    approach: {
      eyebrow: 'شیوه همکاری',
      headingSans: 'Our',
      headingSerif: 'Approach',
      headingFa: 'اپروچ ما',
      items: [
        {
          num: '۰۱',
          title: 'بدون قالب تکراری',
          desc: 'هر پروژه متناسب با اعتبار و ساختار فروش همان برند طراحی می‌شود.',
        },
        {
          num: '۰۲',
          title: 'تحویل فازبندی‌شده و مستند',
          desc: 'زمان‌بندی شفاف، سقف ساعت مشخص و تحویل همراه با مستندات فنی.',
        },
        {
          num: '۰۳',
          title: 'تمرکز روی خروجی واقعی',
          desc: 'سرعت بارگذاری، تجربه بی‌نقص موبایل و تبدیل بازدیدکننده به مشتری.',
        },
      ],
      folderLabel: 'خروجی هر پروژه',
      folderSublabel: '۶ استاندارد ثابت',
      folderHint: 'روی پوشه بروید یا لمس کنید تا استانداردهای تحویل را ببینید',
      folderItems: [
        'سرعت زیر ۱ ثانیه',
        'مستندات فنی کامل',
        'معماری اختصاصی',
        'تست خودکار و QA',
        'تجربه بی‌نقص موبایل',
        'سقف ساعت شفاف',
      ],
    },
    teamSection: {
      eyebrow: 'تأسیس ۲۰۲۵ · استودیوی مستقل',
      headingSans: 'Our',
      headingSerif: 'Team',
      headingFa: 'تیم ما',
      subtitle: 'تیم کوچک، متمرکز و مستقیم — بدون لایه‌های اضافی بین ایده شما و اجرای نهایی.',
      ctaLabel: 'شروع همکاری',
      members: [
        {
          index: '۰۱',
          name: 'پویا رئیسی‌نسب',
          role: 'معماری فنی و رشد',
          handle: '@pouya',
          photo: './assets/team-1.webp',
        },
        {
          index: '۰۲',
          name: 'هلیا رحمانی',
          role: 'طراحی محصول و تجربه کاربری',
          handle: '@helia',
          photo: './assets/team-2.webp',
        },
        {
          index: '۰۳',
          name: 'پرهام عبدالملکی',
          role: 'توسعه و تضمین کیفیت',
          handle: '@parham',
          photo: './assets/team-3.webp',
        },
        {
          index: '۰۴',
          name: 'پارسا',
          role: 'کارگردانی هنری و مهندسی فرانت‌اند',
          handle: '@parsa',
          photo: './assets/team-4.webp',
        },
      ],
    },
    footer: {
      note: 'اگر سایت فعلی‌تان در شأن برندتان نیست، بررسی اولیه آن را رایگان انجام می‌دهیم.',
      whatsappBtn: 'گفت‌وگو در واتساپ',
      emailBtn: 'ارسال ایمیل',
      copyright: '© ۲۰۲۵ استودیو طراحی و مهندسی وب نت‌ویژن (NetVision Studio)',
      backToTop: 'بازگشت به بالا ↑',
    },
  },
  en: {
    metaTitle: 'NetVision Studio — Independent Web Design & Engineering Studio',
    nav: {
      work: 'Work',
      services: 'Services',
      approach: 'Approach',
      team: 'Team',
      contact: 'Contact',
      toggleLabel: 'فا',
      toggleAria: 'تغییر زبان به فارسی',
    },
    hero: {
      studioLabel: 'Independent web design studio',
      statusLabel: 'Open for commissions',
      lead: 'We design and build websites, smart B2B catalogs and sales engines for brands that refuse to look like everyone else.',
      cta: 'See the work',
    },
    work: {
      eyebrow: 'Featured Archive',
      headingSans: 'Selected',
      headingSerif: 'Works',
      headingFa: '',
      items: [
        {
          id: 'daria',
          index: '01',
          industry: 'Health & Sports Supplements',
          title: 'Daria Sepehr Salamat',
          description:
            '27× site speed acceleration paired with a bespoke exhibition lead-capture wheel engine (57 production releases & 27 automated tests).',
          metricValue: '27×',
          metricLabel: 'Faster load speed · 57 releases · 27 automated tests',
          tag: 'PERFORMANCE / LEAD ENGINE',
          poster: './assets/work-daria.webp',
        },
        {
          id: 'uhis',
          index: '02',
          industry: 'Medical Devices & Hearing Health',
          title: 'Doyomed / UHIS International Clinics',
          description:
            '4-language platform (Persian, English, Arabic, Turkish) featuring an interactive hearing-loss audio simulator and multi-clinic booking wizard.',
          metricValue: '4 Langs',
          metricLabel: 'Interactive audio simulator · Multi-clinic booking',
          tag: 'FA · EN · AR · TR / AUDIO SIM',
          poster: './assets/work-uhis.webp',
        },
        {
          id: 'dibadin',
          index: '03',
          industry: 'Enterprise Networking & IT Hardware',
          title: 'Dibadin Smart Platform',
          description:
            'B2B e-commerce architecture engineered for 600+ specialized hardware SKUs with live inventory control and technical filtering.',
          metricValue: '600+',
          metricLabel: 'Specialized SKUs · Live inventory & smart B2B filters',
          tag: 'B2B CATALOG / 600+ SKUS',
          poster: './assets/work-dibadin.webp',
        },
        {
          id: 'xenterra',
          index: '04',
          industry: 'Solar Energy & Industrial Equipment',
          title: 'Xenterra Solar',
          description:
            'Engineering product catalog architecture and international B2B pricing matrix for export sales teams.',
          metricValue: 'B2B',
          metricLabel: 'Engineering catalog · Global pricing matrix',
          tag: 'ENGINEERING MATRIX / GLOBAL',
          poster: './assets/work-xenterra.webp',
        },
      ],
    },
    services: {
      items: [
        {
          num: '01',
          title: 'Bespoke Web Design & Redesign',
          desc: 'Tailored web experiences for B2B enterprises, healthcare leaders, and luxury brands.',
          image: './assets/stamp-1.webp',
        },
        {
          num: '02',
          title: 'Speed & Server Optimization',
          desc: 'Root-cause server and WordPress engineering to eliminate slow loads and drop-off.',
          image: './assets/stamp-2.webp',
        },
        {
          num: '03',
          title: 'Smart B2B Industrial Catalogs',
          desc: 'Structuring hundreds of technical SKUs with precision filters and inventory logic.',
          image: './assets/stamp-3.webp',
        },
        {
          num: '04',
          title: 'Campaign & Exhibition Tools',
          desc: 'Interactive spin-to-win wheels, diagnostic wizards, and SMS lead-capture engines.',
          image: './assets/stamp-4.webp',
        },
        {
          num: '05',
          title: 'Multilingual & Export Sites',
          desc: 'Clean RTL/LTR architecture across Persian, English, Arabic, and Turkish.',
          image: './assets/stamp-2.webp',
        },
        {
          num: '06',
          title: 'Monthly Retainer & QA',
          desc: 'Dedicated engineering team with transparent hour caps and structured release logs.',
          image: './assets/stamp-3.webp',
        },
      ],
    },
    approach: {
      eyebrow: 'How We Work',
      headingSans: 'Our',
      headingSerif: 'Approach',
      headingFa: '',
      items: [
        {
          num: '01',
          title: 'Zero Recycled Templates',
          desc: 'Every engagement is architected around your brand equity and real sales motion.',
        },
        {
          num: '02',
          title: 'Phased & Documented Delivery',
          desc: 'Clear milestones, transparent hour ceilings, and complete technical handover docs.',
        },
        {
          num: '03',
          title: 'Built for Real Outcomes',
          desc: 'Sub-second load times, immaculate mobile polish, and measurable visitor conversion.',
        },
      ],
      folderLabel: 'Every Delivery',
      folderSublabel: '6 core standards',
      folderHint: 'Hover or tap the folder to inspect our delivery guarantees',
      folderItems: [
        'Sub-1s Load Time',
        'Full Technical Docs',
        'Bespoke Architecture',
        'Automated QA Tests',
        'Immaculate Mobile UI',
        'Transparent Scope',
      ],
    },
    teamSection: {
      eyebrow: 'Est. 2025 · Independent Studio',
      headingSans: 'Our',
      headingSerif: 'Team',
      headingFa: '',
      subtitle: 'A tight, senior collective — direct collaboration with the people actually designing and shipping your product.',
      ctaLabel: 'Get In Touch',
      members: [
        {
          index: '01',
          name: 'Pouya Raisinasab',
          role: 'Technical Architecture & Growth',
          handle: '@pouya',
          photo: './assets/team-1.webp',
        },
        {
          index: '02',
          name: 'Helia Rahmani',
          role: 'Product Design & UX',
          handle: '@helia',
          photo: './assets/team-2.webp',
        },
        {
          index: '03',
          name: 'Parham Abdolmaleki',
          role: 'Engineering & QA',
          handle: '@parham',
          photo: './assets/team-3.webp',
        },
        {
          index: '04',
          name: 'Parsa',
          role: 'Art Direction & Creative Frontend',
          handle: '@parsa',
          photo: './assets/team-4.webp',
        },
      ],
    },
    footer: {
      note: 'If your current website falls short of your brand standard, we will audit it for free.',
      whatsappBtn: 'Chat on WhatsApp',
      emailBtn: 'Send an Email',
      copyright: '© 2025 NetVision Studio. Independent Web Design & Engineering.',
      backToTop: 'Back to top ↑',
    },
  },
};
