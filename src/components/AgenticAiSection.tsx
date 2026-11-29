import React, { useState } from 'react';
import type { Lang } from '../data/content';
import PromptComposer, { type ActionId } from './pinui/PromptComposer';
import { useSensoryUI } from '../lib/sensory-ui';
import NetVisionLogo from './NetVisionLogo';

interface AgenticAiSectionProps {
  lang: Lang;
  onOpenAudit: (topic?: string) => void;
}

interface AgentExecution {
  id: number;
  prompt: string;
  model: string;
  toolName: string;
  latency: string;
  steps: string[];
  summary: string;
}

const SCENARIOS = {
  fa: [
    {
      label: 'پیشنهاد محصول در کاتالوگ B2B',
      action: 'image' as ActionId,
      text: 'سوییچ شبکه ۴۸ پورت PoE مناسب دیتاسنتر با موجودی انبار پیشنهاد بده',
    },
    {
      label: 'رزرو نوبت خودکار',
      action: 'event' as ActionId,
      text: 'نوبت تست شنوایی برای سه‌شنبه ساعت ۱۱ در شعبه تهران رزرو کن',
    },
    {
      label: 'پیش‌فاکتور از کاتالوگ PDF',
      action: 'docs' as ActionId,
      text: 'بر اساس لیست قیمت PDF برای ۵۰ عدد اینورتر خورشیدی پیش‌فاکتور بزن',
    },
    {
      label: 'نیازسنجی و ثبت در CRM',
      action: 'note' as ActionId,
      text: 'درخواست همکاری داروخانه سپهر رو با امتیاز بالا توی CRM ثبت کن',
    },
  ],
  en: [
    {
      label: 'Smart B2B Catalog Search',
      action: 'image' as ActionId,
      text: 'Recommend an in-stock 48-port PoE switch for enterprise racks',
    },
    {
      label: 'Agentic Clinic Booking',
      action: 'event' as ActionId,
      text: 'Book a hearing assessment slot for Tuesday 11:00 AM in Tehran',
    },
    {
      label: 'Instant PDF Quote',
      action: 'docs' as ActionId,
      text: 'Parse the solar PDF price sheet and draft a quote for 50 inverters',
    },
    {
      label: 'Lead Qualification → CRM',
      action: 'note' as ActionId,
      text: 'Qualify Sepehr Pharmacy partnership inquiry and sync to CRM',
    },
  ],
};

function buildExecution(
  prompt: string,
  action: ActionId | null,
  model: string,
  lang: Lang
): AgentExecution {
  const isFa = lang === 'fa';
  const id = Date.now();

  if (action === 'event') {
    return {
      id,
      prompt,
      model,
      toolName: 'mcp.calendar.bookSlot()',
      latency: '0.34s',
      steps: isFa
        ? [
            'بررسی ظرفیت خالی تقویم کلینیک / تیم فروش',
            'رزرو خودکار زمان پیشنهادی و تولید کد پیگیری',
            'آماده‌سازی پیامک و ایمیل تأیید برای مشتری',
          ]
        : [
            'Checked live availability across branch calendars',
            'Reserved slot & generated confirmation reference #NV-409',
            'Queued automated SMS & calendar invite',
          ],
      summary: isFa
        ? 'نوبت با موفقیت رزرو شد و لینک مدیریت جلسه به کاربر نمایش داده می‌شود — بدون دخالت اپراتور.'
        : 'Slot confirmed automatically with instant calendar sync—zero manual handoff.',
    };
  }

  if (action === 'docs') {
    return {
      id,
      prompt,
      model,
      toolName: 'mcp.rag.parsePriceMatrix()',
      latency: '0.41s',
      steps: isFa
        ? [
            'استخراج ردیف‌های فنی و تخفیف پلکانی از کاتالوگ PDF',
            'محاسبه جمع کل، موجودی و زمان تحویل B2B',
            'تولید پیش‌فاکتور رسمی آماده ارسال در واتساپ یا ایمیل',
          ]
        : [
            'Extracted SKU pricing tiers & specs from PDF datasheet',
            'Calculated B2B volume discount & live lead time',
            'Drafted structured quote ready for WhatsApp or PDF export',
          ],
      summary: isFa
        ? 'پیش‌فاکتور دقیق در کمتر از نیم ثانیه محاسبه و آماده تأیید نهایی تیم فروش شد.'
        : 'Structured B2B quote generated in under half a second from your real price matrix.',
    };
  }

  if (action === 'note') {
    return {
      id,
      prompt,
      model,
      toolName: 'mcp.crm.qualifyLead()',
      latency: '0.29s',
      steps: isFa
        ? [
            'تحلیل نیاز مشتری و امتیازدهی کیفیت سرنخ (Lead Score: 92/100)',
            'ثبت خودکار پروفایل و خلاصه مکالمه در CRM شما',
            'ارسال نوتیفیکیشن فوری برای مدیر فروش در تلگرام / واتساپ',
          ]
        : [
            'Scored lead intent & budget signals (Score: 92/100)',
            'Synced structured deal & conversation summary to CRM',
            'Triggered instant alert for your sales lead',
          ],
      summary: isFa
        ? 'سرنخ فروش بدون فرم‌های طولانی، مستقیم وارد پایپ‌لاین فروش شما شد.'
        : 'Qualified lead routed straight into your CRM pipeline—no friction, no lost inquiries.',
    };
  }

  return {
    id,
    prompt,
    model,
    toolName: 'mcp.catalog.semanticQuery()',
    latency: '0.38s',
    steps: isFa
      ? [
          'جستجوی معنایی روی بیش از ۶۰۰ قلم کالای واقعی و دیتابیس موجودی',
          'فیلتر مدل‌های سازگار و مقایسه مشخصات فنی کلیدی',
          'پیشنهاد ۳ گزینه دقیق همراه با دکمه استعلام قیمت مستقیم',
        ]
      : [
          'Queried live product catalog & stock API via semantic RAG',
          'Filtered compatible specs & compared key engineering metrics',
          'Returned 3 exact SKUs with one-click quote action',
        ],
    summary: isFa
      ? 'ایجنت سایت پاسخ دقیق را مستقیماً از دیتابیس واقعی شما استخراج کرد — بدون خطا و توهم.'
      : 'Agent resolved the request directly against your live catalog—grounded, accurate, instant.',
  };
}

export const AgenticAiSection: React.FC<AgenticAiSectionProps> = ({ lang, onOpenAudit }) => {
  const isFa = lang === 'fa';
  const { playSound } = useSensoryUI();
  const [prefill, setPrefill] = useState<{
    text: string;
    action: ActionId | null;
    nonce: number;
  } | null>(null);
  const [execution, setExecution] = useState<AgentExecution | null>(null);

  const scenarios = SCENARIOS[lang];

  const handleComposerSound = (event: 'pick' | 'clear' | 'voice' | 'model' | 'send') => {
    if (event === 'send') void playSound('interaction.confirm', { volume: 0.82 });
    else if (event === 'pick' || event === 'voice') void playSound('interaction.tap', { volume: 0.68 });
    else void playSound('interaction.subtle', { volume: 0.55 });
  };

  const handleSend = (payload: { text: string; action: ActionId | null; model: string }) => {
    setExecution(buildExecution(payload.text, payload.action, payload.model, lang));
  };

  const pillars = isFa
    ? [
        {
          num: '۰۱',
          title: 'ایجنت فروش و مشاور ۲۴/۷',
          desc: 'آموزش‌دیده روی کاتالوگ واقعی، مستندات و قوانین برند شما با معماری RAG و کنترل کامل روی پاسخ‌ها.',
        },
        {
          num: '۰۲',
          title: 'اجرای واقعی کارها (MCP & API)',
          desc: 'فراتر از یک چت‌بات معمولی؛ بررسی موجودی انبار، رزرو نوبت، صدور پیش‌فاکتور و ثبت مستقیم لید در CRM.',
        },
        {
          num: '۰۳',
          title: 'تعامل صوتی، متنی و چندزبانه',
          desc: 'تجربه کاربری هم‌تراز محصولات مدرن دنیا با پشتیبانی طبیعی از فارسی، انگلیسی، عربی و ترکی.',
        },
      ]
    : [
        {
          num: '01',
          title: '24/7 Brand-Grounded AI Agent',
          desc: 'Trained strictly on your real catalog, docs, and pricing using production RAG and guardrails.',
        },
        {
          num: '02',
          title: 'Real Actions via MCP & APIs',
          desc: 'Beyond passive chat: check live inventory, book appointments, draft B2B quotes, and sync leads to CRM.',
        },
        {
          num: '03',
          title: 'Voice, Text & Native Multilingual',
          desc: 'Modern AI-native UX supporting Persian, English, Arabic, and Turkish without breaking layout or tone.',
        },
      ];

  return (
    <section
      className="section agentic-section"
      id="agentic-ai"
      aria-labelledby="agentic-heading"
    >
      {/* Monumental tilted peeking mascot in the background */}
      <div className="agentic-bg-mascot" aria-hidden="true">
        <NetVisionLogo
          size={320}
          bodyColor="rgba(255, 255, 255, 0.055)"
          eyeColor="#000000"
          animated
        />
      </div>

      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            <span>
              {isFa
                ? 'وب‌سایت ایجنتیک و ادغام هوش مصنوعی'
                : 'AGENTIC WEB & AI INTEGRATION'}
            </span>
          </div>

          <div className="section-heading-row">
            <h2 className="section-title" id="agentic-heading">
              {isFa ? (
                'سایت شما را ایجنتیک می‌کنیم و به هوش مصنوعی واقعی متصل می‌کنیم.'
              ) : (
                <span className="editorial-pair" dir="ltr">
                  <span className="pair-sans">Agentic</span>
                  <em className="pair-serif">Websites</em>
                </span>
              )}
            </h2>
            {isFa && (
              <span className="editorial-pair editorial-pair-sub" dir="ltr" aria-hidden="true">
                <span className="pair-sans">Agentic</span>
                <em className="pair-serif">Web</em>
              </span>
            )}
          </div>

          <p className="agentic-lead">
            {isFa
              ? 'دیگر کافی نیست وب‌سایت فقط یک کاتالوگ خاموش باشد. ما هوش مصنوعی و ابزارهای ایجنتیک (RAG · MCP · Voice) را مستقیم در قلب سایت شما ادغام می‌کنیم تا بازدیدکننده بپرسد، محصول پیدا کند، نوبت بگیرد و خرید کند — همین پایین امتحانش کنید.'
              : 'A modern website shouldn’t be a silent brochure. We embed AI agents (RAG · MCP · Voice) directly into your site so visitors can search, book, request quotes, and convert effortlessly—try the live composer below.'}
          </p>
        </div>

        {/* Interactive PinUI Prompt Composer Stage */}
        <div className="agentic-stage reveal">
          <div className="agentic-stage-bar" dir="ltr">
            <div className="agentic-stage-brand">
              <NetVisionLogo size={32} bodyColor="#FFFFFF" eyeColor="#09090B" animated />
              <span>NETVISION AGENTIC SANDBOX</span>
            </div>
            <span className="agentic-stage-status" dir={isFa ? 'rtl' : 'ltr'}>
              {isFa ? 'دموی تعاملی · کارت‌ها یا میکروفون را امتحان کنید' : 'Interactive Demo · Try the cards or Voice'}
            </span>
          </div>

          {/* Quick-Try Scenario Pills */}
          <div className="agentic-scenarios">
            <span className="agentic-scenarios-label">
              {isFa ? 'امتحان سریع:' : 'Try a scenario:'}
            </span>
            <div className="agentic-scenarios-row">
              {scenarios.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  className="agentic-scenario-pill"
                  onClick={() => {
                    void playSound('interaction.subtle', { volume: 0.6 });
                    setPrefill({ text: s.text, action: s.action, nonce: Date.now() });
                  }}
                >
                  <span>{s.label}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
          </div>

          {/* PinUI PromptComposer */}
          <div className="agentic-composer-wrap">
            <PromptComposer
              theme="dark"
              lang={lang}
              prefill={prefill}
              onSound={handleComposerSound}
              onSend={handleSend}
            />
          </div>

          {/* Live Simulated Agent Execution Receipt */}
          {execution && (
            <div className="agentic-receipt" key={execution.id}>
              <div className="agentic-receipt-top">
                <div className="agentic-receipt-meta" dir="ltr">
                  <span className="agentic-receipt-badge">✓ AGENT EXECUTED</span>
                  <code>{execution.toolName}</code>
                  <span className="agentic-receipt-pill">{execution.model}</span>
                  <span className="agentic-receipt-pill">{execution.latency}</span>
                </div>
                <button
                  type="button"
                  className="agentic-receipt-clear"
                  onClick={() => {
                    void playSound('interaction.subtle', { volume: 0.5 });
                    setExecution(null);
                  }}
                  aria-label={isFa ? 'بستن نتیجه' : 'Dismiss result'}
                >
                  ✕
                </button>
              </div>

              <p className="agentic-receipt-prompt">«{execution.prompt}»</p>

              <ul className="agentic-receipt-steps">
                {execution.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>

              <div className="agentic-receipt-foot">
                <p className="agentic-receipt-summary">{execution.summary}</p>
                <button
                  type="button"
                  className="btn btn-primary agentic-receipt-cta"
                  onClick={() =>
                    onOpenAudit(
                      isFa
                        ? 'وب‌سایت ایجنتیک و ادغام هوش مصنوعی (AI Agent / MCP)'
                        : 'Agentic Website & AI Integration (RAG / MCP)'
                    )
                  }
                >
                  <span>
                    {isFa ? 'این قابلیت را برای سایت من بسازید' : 'Build This for My Site'}
                  </span>
                  <span className="btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 3 Minimal Agentic Pillars */}
        <div className="agentic-pillars reveal">
          {pillars.map((p) => (
            <div className="agentic-pillar" key={p.num}>
              <span className="agentic-pillar-num">{p.num}</span>
              <h3 className="agentic-pillar-title">{p.title}</h3>
              <p className="agentic-pillar-desc">{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="agentic-bottom-cta reveal">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              onOpenAudit(
                isFa
                  ? 'وب‌سایت ایجنتیک و ادغام هوش مصنوعی (AI Agent / MCP)'
                  : 'Agentic Website & AI Integration (RAG / MCP)'
              )
            }
          >
            <span>
              {isFa
                ? 'مشاوره رایگان ایجنتیک کردن وب‌سایت شما'
                : 'Book Free Agentic Web Consultation'}
            </span>
            <span className="btn-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default AgenticAiSection;
