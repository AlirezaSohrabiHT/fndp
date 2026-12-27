import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";

type FaqTopic = "all" | "services" | "coding" | "standards" | "support";

interface FaqItem {
  id: string;
  topic: Exclude<FaqTopic, "all">;
  topicLabel: string;
  q: string;
  a: string;
}

const TOPICS: { id: FaqTopic; label: string }[] = [
  { id: "all", label: "همه پرسش‌ها" },
  { id: "coding", label: "سامانه کدگذاری" },
  { id: "standards", label: "استاندارد توانیر" },
  { id: "services", label: "خدمات مهندسی" },
  { id: "support", label: "دفاتر و دمو" },
];

const FAQS: FaqItem[] = [
  {
    id: "coding-problem",
    topic: "coding",
    topicLabel: "سامانه کدگذاری",
    q: "سامانه کدگذاری آنلاین تجهیزات فرداد چه مشکلی را حل می‌کند؟",
    a: "کدگذاری دستی تجهیزات شبکه برق و آماده‌سازی جداول ژئودیتابیس توانیر زمان‌بر و مستعد خطای انسانی است. سامانه کدگذاری آنلاین فرداد نیرو این فرآیند را به‌صورت خودکار انجام می‌دهد، کدها را اعتبارسنجی می‌کند و خطای ورود داده را تا ۹۰٪ کاهش می‌دهد.",
  },
  {
    id: "services-scope",
    topic: "services",
    topicLabel: "خدمات مهندسی",
    q: "شرکت فرداد (فرداد نیرو داده پردازان) چه خدماتی ارائه می‌دهد؟",
    a: "فرداد در سه حوزه تخصصی فعالیت می‌کند: ۱) طراحی نرم‌افزارهای GIS و کدگذاری تجهیزات صنعت برق مطابق استاندارد توانیر، ۲) طراحی، نظارت و اجرای نیروگاه‌های خورشیدی، و ۳) مهندسی، نظارت و اجرای پست‌ها و خطوط فوق‌توزیع.",
  },
  {
    id: "tavanir-compat",
    topic: "standards",
    topicLabel: "استاندارد توانیر",
    q: "آیا خروجی‌های نرم‌افزار GIS فرداد با استاندارد شرکت‌های برق منطقه‌ای و توزیع سازگار است؟",
    a: "بله، ساختار جداول، نام‌گذاری فیلدها و قوانین کدگذاری در سامانه فرداد دقیقاً مطابق با آخرین دستورالعمل‌های توانیر طراحی شده و مستقیماً در ژئودیتابیس‌های شرکت‌های توزیع و برق منطقه‌ای قابل بارگذاری است.",
  },
  {
    id: "offices-coverage",
    topic: "support",
    topicLabel: "دفاتر و دمو",
    q: "فرداد نیرو در چه شهرهایی دفتر دارد و خدمات را به کدام مناطق ارائه می‌دهد؟",
    a: "فرداد نیرو دارای دفاتر فعال در تهران و مشهد است و خدمات مهندسی، نرم‌افزاری و مشاوره پروژه‌های GIS، خورشیدی و فوق‌توزیع را به کارفرمایان و پیمانکاران در سراسر ایران ارائه می‌دهد.",
  },
  {
    id: "demo-request",
    topic: "support",
    topicLabel: "دفاتر و دمو",
    q: "چگونه می‌توانیم دمو سامانه کدگذاری یا مشاوره پروژه دریافت کنیم؟",
    a: "می‌توانید از طریق تماس مستقیم با دفاتر مشهد (۰۵۱-۹۱۰۹۸۴۸۰) و تهران (۰۲۱-۹۱۰۹۸۴۸۰) در بخش تماس همین صفحه با تیم فنی فرداد در ارتباط باشید.",
  },
];

const FADE_OUT_MS = 200;

export default function FAQ() {
  const [selectedTopic, setSelectedTopic] = useState<FaqTopic>("all");
  const [displayTopic, setDisplayTopic] = useState<FaqTopic>("all");
  const [isFadingOut, setIsFadingOut] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleTopicChange = (nextTopic: FaqTopic) => {
    if (nextTopic === selectedTopic) return;
    setSelectedTopic(nextTopic);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplayTopic(nextTopic);
      setIsFadingOut(false);
      return;
    }

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    setIsFadingOut(true);
    timerRef.current = window.setTimeout(() => {
      setDisplayTopic(nextTopic);
      setIsFadingOut(false);
      timerRef.current = null;
    }, FADE_OUT_MS);
  };

  const visibleFaqs =
    displayTopic === "all"
      ? FAQS
      : FAQS.filter((item) => item.topic === displayTopic);

  const leadFaq = visibleFaqs[0];

  return (
    <section
      id="faq"
      className="mx-auto max-w-[2000px] px-6 py-20 lg:px-10 lg:py-24"
    >
      {/* Header + Filter Controls */}
      <Reveal>
        <div className="flex flex-col justify-between gap-6 border-b border-border pb-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl lg:text-4xl">
              سوالات متداول
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-8 text-ink-secondary">
              پاسخ مستقیم به پرسش‌های فنی کارفرمایان، واحدهای <bdi>GIS</bdi> و
              پیمانکاران صنعت برق
            </p>
          </div>

          <div
            role="tablist"
            aria-label="فیلتر موضوع سوالات متداول"
            className="flex flex-wrap gap-2"
          >
            {TOPICS.map((t) => {
              const active = t.id === selectedTopic;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleTopicChange(t.id)}
                  className={`cursor-pointer rounded-lg border px-4 py-2 text-[14px] font-medium transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] motion-reduce:transition-none ${
                    active
                      ? "border-ink bg-ink text-dark-text"
                      : "border-border bg-surface text-ink-secondary hover:border-border-strong hover:text-ink"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* Lead Open Q&A Card with pure Fade-Out -> Fade-In */}
      {leadFaq && (
        <Reveal delay={80}>
          <article className="mt-10 overflow-hidden rounded-xl border border-border bg-surface p-7 sm:p-9">
            <div
              className={`grid gap-6 transition-opacity duration-200 ease-out lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start lg:gap-12 motion-reduce:transition-none ${
                isFadingOut ? "opacity-0" : "opacity-100"
              }`}
            >
              <div>
                <span className="text-[13px] font-medium text-accent">
                  {leadFaq.topicLabel}
                </span>
                <h3 className="mt-2.5 text-xl font-semibold leading-[1.4] text-ink sm:text-2xl">
                  {leadFaq.q}
                </h3>
              </div>
              <p className="text-[15px] leading-8 text-ink-secondary sm:text-[16px]">
                {leadFaq.a}
              </p>
            </div>
          </article>
        </Reveal>
      )}

      {/* Smoothly Collapsing Secondary Grid with pure Fade-Out -> Fade-In */}
      <div
        className={`grid transition-[grid-template-rows,opacity,margin] duration-300 ease-out motion-reduce:transition-none ${
          visibleFaqs.length > 1
            ? "mt-6 grid-rows-[1fr] opacity-100"
            : "mt-0 grid-rows-[0fr] opacity-0"
        }`}
        aria-hidden={visibleFaqs.length <= 1}
      >
        <div className="overflow-hidden">
          <div
            className={`grid gap-6 transition-opacity duration-200 ease-out md:grid-cols-2 motion-reduce:transition-none ${
              isFadingOut ? "opacity-0" : "opacity-100"
            }`}
          >
            {visibleFaqs.slice(1).map((item) => (
              <article
                key={item.id}
                className="h-full rounded-xl border border-border bg-surface p-7 sm:p-8"
              >
                <span className="text-[13px] font-medium text-accent">
                  {item.topicLabel}
                </span>
                <h3 className="mt-2.5 text-[18px] font-semibold leading-[1.4] text-ink sm:text-[19px]">
                  {item.q}
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-ink-secondary">
                  {item.a}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
