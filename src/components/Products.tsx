import { useEffect, useRef, useState } from "react";
import MagneticLink from "./MagneticLink";
import Reveal from "./Reveal";

interface SlideItem {
  value: string;
  label: string;
  title: string;
  desc: string;
  points: string[];
}

// In RTL grid: index 0 = right, index 1 = middle, index 2 = left
const SLIDES: SlideItem[] = [
  {
    value: "۱۰۰٪",
    label: "انطباق با توانیر",
    title: "انطباق کامل با دستورالعمل کدگذاری و ژئودیتابیس توانیر",
    desc: "تمامی قوانین نام‌گذاری، ساختار جداول توصیفی، روابط مکانی بین پست، فیدر و ترانسفورماتور و قالب نهایی خروجی در سامانه کدگذاری آنلاین فرداد نیرو دقیقاً بر اساس آخرین دستورالعمل‌های شرکت توانیر پیاده‌سازی شده‌اند تا فایل تحویلی بدون نیاز به ویرایش ساختاری توسط شرکت‌های توزیع و برق منطقه‌ای پذیرفته شود.",
    points: [
      "تولید خودکار کد یکتا بر اساس منطقه، پست، فیدر و کلاس تجهیز",
      "سازگار با ساختار جداول شرکت‌های توزیع و برق منطقه‌ای",
    ],
  },
  {
    value: "۹۰٪",
    label: "کاهش خطای انسانی",
    title: "اعتبارسنجی خودکار داده‌ها پیش از تحویل به کارفرما",
    desc: "کدگذاری دستی هزاران تجهیز در فایل‌های اکسل همواره با خطاهای تکراری، مغایرت سطح ولتاژ و جاافتادگی فیلدهای اجباری همراه است. سامانه فرداد نیرو هر رکورد را در لحظه با قواعد مهندسی تطبیق می‌دهد، خطاها را گزارش می‌کند و حجم دوباره‌کاری تیم‌های GIS، مهندسین مشاور و پیمانکاران اجرایی را تا ۹۰ درصد کاهش می‌دهد.",
    points: [
      "تشخیص خودکار شناسه‌های تکراری و فیلدهای توصیفی ناقص",
      "بررسی تطابق سطح ولتاژ و توپولوژی اتصال با فیدر بالادستی",
    ],
  },
  {
    value: "۰",
    label: "اصلاح دستی خروجی",
    title: "تبدیل مستقیم برداشت میدانی به ژئودیتابیس آماده بارگذاری",
    desc: "اطلاعات برداشت‌شده از شبکه برق پس از پردازش در سامانه فرداد نیرو مستقیماً در قالب لایه‌های مکانی و جداول استاندارد تولید می‌شود. تیم فنی شما دیگر نیازی به پاک‌سازی دستی داده‌ها، بازنویسی فرمول‌های اکسل یا تبدیل‌های پیچیده فرمت پیش از ورود اطلاعات به سامانه GIS ندارد.",
    points: [
      "پشتیبانی از ورود اطلاعات از فایل اکسل و برداشت‌های میدانی",
      "تحویل یکپارچه و آماده بارگذاری مستقیم در نرم‌افزارهای GIS",
    ],
  },
];

const SLIDE_DURATION_MS = 6500;

export default function Products() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);

  // Clean StrictMode-safe animation loop: strictly progresses 0 (right) -> 1 (middle) -> 2 (left) -> 0 (right)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || isPaused) {
      lastTimeRef.current = null;
      return;
    }

    let rafId = 0;

    const frame = (now: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = now;
      }
      const delta = now - lastTimeRef.current;
      lastTimeRef.current = now;

      elapsedRef.current += delta;

      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        lastTimeRef.current = now;
        setProgress(0);
        setActiveIdx((prev) => (prev + 1) % SLIDES.length);
        return;
      }

      setProgress(elapsedRef.current / SLIDE_DURATION_MS);
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.cancelAnimationFrame(rafId);
      lastTimeRef.current = null;
    };
  }, [activeIdx, isPaused]);

  const handleSelect = (idx: number) => {
    elapsedRef.current = 0;
    lastTimeRef.current = null;
    setProgress(0);
    setActiveIdx(idx);
  };

  return (
    <section
      id="products"
      className="border-y border-border-dark bg-ink py-20 text-dark-text lg:py-24"
    >
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        {/* Header aligned with design system */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-border-dark pb-8 lg:flex-row lg:items-end">
            <h2 className="text-2xl font-semibold leading-[1.35] text-dark-text sm:text-3xl lg:text-4xl">
              سامانه کدگذاری آنلاین تجهیزات فرداد نیرو
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticLink
                href="https://fardadniroo.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center rounded-lg bg-dark-text px-6 text-[14px] font-medium text-ink transition-colors duration-150 hover:bg-surface active:scale-[0.98] motion-reduce:transition-none"
              >
                مشاهده سامانه کدگذاری
              </MagneticLink>
              <a
                href="#contact"
                className="inline-flex h-11 items-center rounded-lg border border-border-dark-strong bg-ink-raised px-6 text-[14px] font-medium text-dark-text transition-[background-color,border-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98] motion-reduce:transition-none"
              >
                تماس با واحد فنی
              </a>
            </div>
          </div>
        </Reveal>

        {/* Smooth Sliding RTL Carousel with Right-to-Left Progress Fill */}
        <Reveal delay={100}>
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="mt-10 overflow-hidden rounded-xl border border-border-dark bg-ink-deep"
          >
            {/* Horizontal Sliding Viewport */}
            <div className="overflow-hidden">
              <div
                dir="rtl"
                className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                style={{
                  transform: `translate3d(${activeIdx * 100}%, 0, 0)`,
                }}
              >
                {SLIDES.map((slide, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <div
                      key={slide.label}
                      aria-hidden={!isCurrent}
                      className={`grid w-full shrink-0 gap-8 p-8 transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-10 lg:min-h-[300px] lg:grid-cols-[minmax(0,0.42fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:p-14 motion-reduce:transition-none ${
                        isCurrent ? "opacity-100" : "opacity-35"
                      }`}
                    >
                      {/* Monumental A-Type Figure */}
                      <div>
                        <div className="tabular-nums text-7xl font-semibold leading-none text-accent-dark sm:text-8xl lg:text-[108px]">
                          {slide.value}
                        </div>
                        <div className="mt-4 text-[15px] font-medium text-dark-muted">
                          {slide.label}
                        </div>
                      </div>

                      {/* Detailed Engineering Explanation */}
                      <div className="min-w-0">
                        <h3 className="text-xl font-semibold leading-[1.4] text-dark-text sm:text-2xl lg:text-3xl">
                          {slide.title}
                        </h3>

                        <p className="mt-4 text-[15px] leading-8 text-dark-secondary sm:text-[16px]">
                          {slide.desc}
                        </p>

                        <ul className="mt-6 grid gap-3 border-t border-border-dark pt-5 sm:grid-cols-2">
                          {slide.points.map((point) => (
                            <li
                              key={point}
                              className="border-s-2 border-accent-dark/70 ps-3.5 text-[14px] leading-7 text-dark-text"
                            >
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Slide Selector Bar: Right (0) -> Middle (1) -> Left (2) */}
            <div
              dir="rtl"
              role="tablist"
              aria-label="اسلایدهای سامانه کدگذاری"
              className="grid border-t border-border-dark sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-border-dark"
            >
              {SLIDES.map((slide, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={slide.label}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelect(idx)}
                    className={`relative cursor-pointer overflow-hidden px-6 py-5 text-start transition-colors duration-200 ${
                      isActive
                        ? "bg-ink-raised/70 text-dark-text"
                        : "text-dark-muted hover:bg-ink-raised/35 hover:text-dark-secondary"
                    }`}
                  >
                    {/* Top Progress Track filling strictly Right -> Left */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-border-dark"
                    >
                      <span
                        className="block h-full w-full bg-accent-dark"
                        style={{
                          transformOrigin: "right center",
                          transform: isActive
                            ? `scaleX(${progress.toFixed(4)})`
                            : "scaleX(0)",
                        }}
                      />
                    </span>

                    <div className="flex items-baseline gap-3">
                      <span
                        className={`tabular-nums text-lg font-semibold ${
                          isActive ? "text-accent-dark" : "text-dark-secondary"
                        }`}
                      >
                        {slide.value}
                      </span>
                      <span className="text-[14px] font-medium">
                        {slide.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
