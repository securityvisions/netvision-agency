export type Lang = 'fa' | 'en';

export interface ProjectGalleryItem {
  src: string;
  caption: string;
}

export interface ProjectItem {
  id: 'daria' | 'uhis' | 'valean' | 'dibadin' | 'xenterra';
  index: string;
  industry: string;
  title: string;
  titleEn?: string;
  description: string;
  metricValue: string;
  metricLabel: string;
  tag: string;
  poster: string;
  gallery?: ProjectGalleryItem[];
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
  mindset: string;
  motto: string;
  signature: string;
  taste: string[];
  experience: string[];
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
    status: string;
    note: string;
    whatsappBtn: string;
    emailBtn: string;
    navHeading: string;
    homeLabel: string;
    contactHeading: string;
    location: string;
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
          gallery: [
            { src: './assets/work-daria-1.webp', caption: 'صفحه نخست و کمپین معرفی برند Yava Labs' },
            { src: './assets/work-daria-2.webp', caption: 'کاتالوگ هوشمند محصولات و فیلتر برندها' },
            { src: './assets/work-daria-3.webp', caption: 'فوتر تیره ادیتوریال و پیوندهای اصالت کالا' },
          ],
        },
        {
          id: 'uhis',
          index: '۰۲',
          industry: 'تجهیزات پزشکی و سلامت شنوایی',
          title: 'دویومد / کلینیک‌های بین‌المللی UHIS',
          description:
            'پلتفرم ۴ زبانه (فارسی، انگلیسی، عربی، ترکی) همراه با ابزار بالینی ساخت ادیوگرام (خروجی PDF)، نیازسنجی هوشمند و ویزارد نوبت‌دهی چندکلینیکه.',
          metricValue: '۴ زبان',
          metricLabel: 'ابزار بالینی ادیوگرام · کاتالوگ سمعک · نوبت‌دهی چندکلینیکه',
          tag: 'FA · EN · AR · TR / AUDIOGRAM',
          poster: './assets/work-uhis.webp',
          gallery: [
            { src: './assets/work-uhis-1.webp', caption: 'هیرو سینمایی و ورود به نیازسنجی هوشمند' },
            { src: './assets/work-uhis-2.webp', caption: 'ابزار بالینی ISO 8253 ساخت ادیوگرام و خروجی PDF' },
            { src: './assets/work-uhis-3.webp', caption: 'کاتالوگ تعاملی سمعک در رده‌های Advanced و Premium' },
            { src: './assets/work-uhis-4.webp', caption: 'مسیر سه‌مرحله‌ای بیمار تا اولین صدای شفاف' },
          ],
        },
        {
          id: 'valean',
          index: '۰۳',
          industry: 'واردات و توزیع داروهای تخصصی',
          title: 'ولیان دارو',
          titleEn: '(Valean Darou)',
          description:
            'پلتفرم جامع دارویی برای بیش از ۴۰ محصول ثبت‌شده در ۳۱ استان و ۱۵٬۰۰۰ مرکز و داروخانه، همراه با تست آنلاین خشکی چشم و سبد حوزه‌های درمانی.',
          metricValue: '۱۵٬۰۰۰+',
          metricLabel: 'مرکز و داروخانه · ۳۱ استان · تست آنلاین خشکی چشم',
          tag: 'PHARMA / DRY EYE DIAGNOSTIC',
          poster: './assets/work-valean.webp',
          gallery: [
            { src: './assets/work-valean-1.webp', caption: 'هیرو معرفی آرتلاک ادونسد و شرکای دارویی بین‌المللی' },
            { src: './assets/work-valean-2.webp', caption: 'آمار پوشش کشوری و سبد کامل حوزه‌های درمانی' },
          ],
        },
        {
          id: 'dibadin',
          index: '۰۴',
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
          index: '۰۵',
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
          image: './assets/service-1.webp',
        },
        {
          num: '۰۲',
          title: 'شتاب‌دهی و بهینه‌سازی سرعت',
          desc: 'رفع ریشه‌ای کندی سرور و وردپرس برای جلوگیری از ریزش مشتری.',
          image: './assets/service-2.webp',
        },
        {
          num: '۰۳',
          title: 'کاتالوگ هوشمند صنعتی (B2B)',
          desc: 'ساختاردهی صدها کالا با فیلتر تخصصی و مدیریت موجودی.',
          image: './assets/service-3.webp',
        },
        {
          num: '۰۴',
          title: 'ابزارهای کمپینی و نمایشگاهی',
          desc: 'گردونه شانس، ویزارد تست آنلاین و سیستم جذب لید پیامکی.',
          image: './assets/service-4.webp',
        },
        {
          num: '۰۵',
          title: 'وب‌سایت چندزبانه و صادراتی',
          desc: 'معماری استاندارد فارسی، انگلیسی، عربی و ترکی بدون به‌هم‌ریختگی.',
          image: './assets/service-5.webp',
        },
        {
          num: '۰۶',
          title: 'پشتیبانی و توسعه ماهانه',
          desc: 'تیم فنی اختصاصی با سقف ساعت شفاف و گزارش تحویل منظم.',
          image: './assets/service-6.webp',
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
      ctaLabel: 'مشاهده پروفایل و طرز فکر',
      members: [
        {
          index: '۰۱',
          name: 'پویا رئیسی‌نسب',
          role: 'معماری فنی و رشد',
          handle: '@pouya',
          photo: './assets/team-1.webp',
          mindset:
            'وب‌سایت برای من دکور دیجیتال نیست؛ زیرساخت فروش و اعتبار برند است. هر پروژه را با یک سؤال شروع می‌کنم: کجا سرعت، ساختار یا اعتماد کاربر می‌شکند؟ تا وقتی آن گلوگاه ریشه‌ای حل نشود و خروجی در عدد واقعی دیده نشود، کار را تمام‌شده نمی‌دانم.',
          motto: 'جایی که مهندسی به رشد واقعی تبدیل می‌شود.',
          signature: 'Pouya R.',
          taste: ['سرعت زیر ۱ ثانیه', 'معماری تمیز بدون افزونه اضافی', 'تصمیم‌گیری داده‌محور'],
          experience: [
            'معماری ۲۷ برابر افزایش سرعت داریا سپهر سلامت و موتور جذب لید نمایشگاهی',
            'طراحی ساختار فروش B2B برای کاتالوگ‌های +۶۰۰ قلمی و صادراتی',
            'رهبری فنی، رشد و استقرار زیرساخت‌های پایدار در نت‌ویژن (از ۲۰۲۵)',
          ],
        },
        {
          index: '۰۲',
          name: 'هلیا رحمانی',
          role: 'طراحی محصول و تجربه کاربری',
          handle: '@helia',
          photo: './assets/team-2.webp',
          mindset:
            'طراحی خوب قبل از اینکه خوانده شود، حس می‌شود. وسواس من حذف شلوغی‌ها و ساختن ریتم بصری خلوتی است که کاربر بدون فکر کردن مسیر درست را پیدا کند. به‌جای قالب‌های تکراری، هویت هر برند را در فضا، تایپوگرافی و جزئیات کوچک زنده می‌کنم.',
          motto: 'سادگیِ حساب‌شده، ماندگارترین فرم لوکس بودن است.',
          signature: 'Helia R.',
          taste: ['تایپوگرافی ادیتوریال و گرید سوئیسی', 'میکرواینتراکشن‌های نامحسوس', 'تجربه موبایل در حد اپ نیتیو'],
          experience: [
            'طراحی تجربه کاربری پلتفرم ۴ زبانه دویومد / کلینیک‌های بین‌المللی UHIS',
            'طراحی ویزاردهای تعاملی نوبت‌دهی و ابزارهای کمپینی با نرخ تبدیل بالا',
            'ساخت سیستم‌های طراحی مونوکروم و اختصاصی برای برندهای B2B و سلامت',
          ],
        },
        {
          index: '۰۳',
          name: 'پرهام عبدالملکی',
          role: 'توسعه و تضمین کیفیت',
          handle: '@parham',
          photo: './assets/team-3.webp',
          mindset:
            'جزئیاتی که کاربر نمی‌بیند همان چیزهایی هستند که باعث می‌شوند سایت بی‌نقص حس شود. از تست خودکار تا سازگاری دقیق روی هر مرورگر و گوشی، کار من این است که هیچ ریلیزی با حدس و گمان بالا نرود و سیستم زیر فشار واقعی هم مثل روز اول کار کند.',
          motto: 'کیفیت یک مرحله پایانی نیست؛ عادت هر کامیت است.',
          signature: 'Parham A.',
          taste: ['تست خودکار و ریلیزهای بی‌دردسر', 'کد خوانا و قابل نگهداری', 'پایداری ۱۰۰٪ در موبایل و دسکتاپ'],
          experience: [
            'اجرای ۵۷ ریلیز منظم و ۲۷ تست خودکار در پروژه داریا سپهر سلامت',
            'پیاده‌سازی سیستم انبارداری و فیلتر تخصصی در سامانه هوشمند دیبادین',
            'مسئول تضمین کیفیت، مستندسازی فنی و پشتیبانی ماهانه پروژه‌ها',
          ],
        },
        {
          index: '۰۴',
          name: 'پارسا',
          role: 'کارگردانی هنری و مهندسی فرانت‌اند',
          handle: '@parsa',
          photo: './assets/team-4.webp',
          mindset:
            'مرز بین غریزه بصری و مهندسی دقیق، جایی است که یک وب‌سایت معمولی به یک اثر ماندگار تبدیل می‌شود. روی حس حرکت، کنتراست، تکسچر و ریتم صفحه وسواس دارم تا هر اسکرول و تعامل، شخصیت متفاوت برند را بدون نیاز به توضیح اضافه منتقل کند.',
          motto: 'جایی که جسارت بصری، ماندگار می‌شود.',
          signature: 'Parsa.',
          taste: ['موشن فیزیکی و ۶۰ فریم‌برثانیه', 'ادیتوریال مونوکروم و WebGL ظریف', 'جزئیات میکرو در سطح Awwwards'],
          experience: [
            'کارگردانی هنری و پیاده‌سازی رابط‌های ادیتوریال و تعاملی نت‌ویژن',
            'ساخت تجربه‌های فرانت‌اند مدرن با React، WebGL و انیمیشن‌های دقیق',
            'طراحی هویت بصری دیجیتال برای برندهایی که نمی‌خواهند شبیه بقیه باشند',
          ],
        },
      ],
    },
    footer: {
      status: 'آماده پذیرش پروژه جدید',
      note: 'اگر سایت فعلی‌تان در شأن برندتان نیست، بررسی اولیه آن را رایگان انجام می‌دهیم.',
      whatsappBtn: 'گفت‌وگو در واتساپ',
      emailBtn: 'ارسال ایمیل',
      navHeading: 'بخش‌های صفحه',
      homeLabel: 'خانه',
      contactHeading: 'ارتباط مستقیم',
      location: 'تهران · همکاری بین‌المللی',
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
          gallery: [
            { src: './assets/work-daria-1.webp', caption: 'Homepage Hero & Yava Labs Brand Launch' },
            { src: './assets/work-daria-2.webp', caption: 'Smart Supplement Catalog & Brand Filtering' },
            { src: './assets/work-daria-3.webp', caption: 'Editorial Dark Footer & Authenticity Links' },
          ],
        },
        {
          id: 'uhis',
          index: '02',
          industry: 'Medical Devices & Hearing Health',
          title: 'Doyomed / UHIS International Clinics',
          description:
            '4-language platform (Persian, English, Arabic, Turkish) featuring a clinical ISO 8253 audiogram PDF builder, smart needs assessment, and multi-clinic booking.',
          metricValue: '4 Langs',
          metricLabel: 'Clinical audiogram tool · Interactive catalog · Multi-clinic',
          tag: 'FA · EN · AR · TR / AUDIOGRAM',
          poster: './assets/work-uhis.webp',
          gallery: [
            { src: './assets/work-uhis-1.webp', caption: 'Cinematic Hero & Smart Hearing Assessment' },
            { src: './assets/work-uhis-2.webp', caption: 'Client-side ISO 8253 Clinical Audiogram & A4 PDF Export' },
            { src: './assets/work-uhis-3.webp', caption: 'Interactive Advanced & Premium Hearing Aid Catalog' },
            { src: './assets/work-uhis-4.webp', caption: '3-Step Guided Patient Journey' },
          ],
        },
        {
          id: 'valean',
          index: '03',
          industry: 'Specialty Pharmaceuticals & Eye Care',
          title: 'Valean Darou',
          description:
            'Enterprise pharmaceutical platform covering 40+ registered products across 31 provinces and 15,000+ pharmacies, featuring an interactive dry-eye diagnostic test.',
          metricValue: '15,000+',
          metricLabel: 'Pharmacies & clinics · 31 provinces · Dry-eye test',
          tag: 'PHARMA / DRY EYE DIAGNOSTIC',
          poster: './assets/work-valean.webp',
          gallery: [
            { src: './assets/work-valean-1.webp', caption: 'Artelac Advanced Hero & International Pharma Partners' },
            { src: './assets/work-valean-2.webp', caption: 'National Distribution Metrics & Therapeutic Categories' },
          ],
        },
        {
          id: 'dibadin',
          index: '04',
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
          index: '05',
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
          image: './assets/service-1.webp',
        },
        {
          num: '02',
          title: 'Speed & Server Optimization',
          desc: 'Root-cause server and WordPress engineering to eliminate slow loads and drop-off.',
          image: './assets/service-2.webp',
        },
        {
          num: '03',
          title: 'Smart B2B Industrial Catalogs',
          desc: 'Structuring hundreds of technical SKUs with precision filters and inventory logic.',
          image: './assets/service-3.webp',
        },
        {
          num: '04',
          title: 'Campaign & Exhibition Tools',
          desc: 'Interactive spin-to-win wheels, diagnostic wizards, and SMS lead-capture engines.',
          image: './assets/service-4.webp',
        },
        {
          num: '05',
          title: 'Multilingual & Export Sites',
          desc: 'Clean RTL/LTR architecture across Persian, English, Arabic, and Turkish.',
          image: './assets/service-5.webp',
        },
        {
          num: '06',
          title: 'Monthly Retainer & QA',
          desc: 'Dedicated engineering team with transparent hour caps and structured release logs.',
          image: './assets/service-6.webp',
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
      ctaLabel: 'Read Profile & Mindset',
      members: [
        {
          index: '01',
          name: 'Pouya Raisinasab',
          role: 'Technical Architecture & Growth',
          handle: '@pouya',
          photo: './assets/team-1.webp',
          mindset:
            'A website is never digital decoration—it is sales infrastructure and brand authority. Every project starts with one question: where do speed, structure, or trust break down? Until that bottleneck is solved at the root and reflected in real numbers, the work is not done.',
          motto: 'Where engineering turns into measurable growth.',
          signature: 'Pouya R.',
          taste: ['Sub-second performance', 'Lean zero-bloat systems', 'Data-backed architecture'],
          experience: [
            'Architected 27× speed acceleration & exhibition lead engine for Daria Sepehr',
            'Designed B2B catalog infrastructure for 600+ technical SKUs & export teams',
            'Leading technical architecture & growth at NetVision Studio (Est. 2025)',
          ],
        },
        {
          index: '02',
          name: 'Helia Rahmani',
          role: 'Product Design & UX',
          handle: '@helia',
          photo: './assets/team-2.webp',
          mindset:
            'Good design is felt before a single word is read. My obsession is stripping away noise and shaping quiet visual rhythm so users move effortlessly. Instead of recycled templates, every brand’s identity lives in spacing, typography, and unseen details.',
          motto: 'Intentional simplicity is the sharpest form of luxury.',
          signature: 'Helia R.',
          taste: ['Editorial typography & Swiss grids', 'Invisible micro-interactions', 'Native-grade mobile UX'],
          experience: [
            'Led UX for the 4-language Doyomed / UHIS International Clinics platform',
            'Designed interactive multi-clinic booking wizards & high-converting campaign flows',
            'Crafted bespoke monochrome design systems for healthcare & B2B brands',
          ],
        },
        {
          index: '03',
          name: 'Parham Abdolmaleki',
          role: 'Engineering & QA',
          handle: '@parham',
          photo: './assets/team-3.webp',
          mindset:
            'The details users never consciously notice are exactly what make software feel effortless. From automated test suites to exact cross-device fidelity, my focus is ensuring zero releases ship on guesswork and every system holds up under real traffic.',
          motto: 'Quality isn’t a final phase—it’s a habit in every commit.',
          signature: 'Parham A.',
          taste: ['Automated QA & calm releases', 'Maintainable clean code', '100% mobile & desktop reliability'],
          experience: [
            'Delivered 57 production releases & 27 automated tests for Daria Sepehr',
            'Engineered live inventory & technical filtering for Dibadin Smart Platform',
            'Owning QA discipline, technical documentation & monthly retainers',
          ],
        },
        {
          index: '04',
          name: 'Parsa',
          role: 'Art Direction & Creative Frontend',
          handle: '@parsa',
          photo: './assets/team-4.webp',
          mindset:
            'Operating in the space between visual instinct and engineering precision. I obsess over motion feel, contrast, texture, and pacing so every scroll and interaction communicates a brand’s edge before anyone explains it.',
          motto: 'Where bold becomes permanent.',
          signature: 'Parsa.',
          taste: ['60fps tactile physics motion', 'Monochrome editorial & subtle WebGL', 'Awwwards-level micro craft'],
          experience: [
            'Art direction & interactive frontend architecture for NetVision Studio',
            'Crafting modern React, WebGL & bespoke motion experiences',
            'Building digital identities for brands that refuse to be background noise',
          ],
        },
      ],
    },
    footer: {
      status: 'Open for new commissions',
      note: 'If your current website falls short of your brand standard, we will audit it for free.',
      whatsappBtn: 'Chat on WhatsApp',
      emailBtn: 'Send an Email',
      navHeading: 'Sitemap',
      homeLabel: 'Home',
      contactHeading: 'Direct Contact',
      location: 'Tehran · Worldwide',
      copyright: '© 2025 NetVision Studio. Independent Web Design & Engineering.',
      backToTop: 'Back to top ↑',
    },
  },
};
