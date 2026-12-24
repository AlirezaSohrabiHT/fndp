import { Check } from "lucide-react";
import gisImg from "../assets/gis-analytics.jpg";
import solarImg from "../assets/solar.jpg";
import substationImg from "../assets/substation.jpg";

const FEATURED_SERVICE = {
  image: gisImg,
  imageAlt: "تحلیل داده‌های مکانی و نرم‌افزارهای GIS صنعت برق فرداد",
  title: "GIS و پایگاه‌های داده مکانی صنعت برق",
  desc: "طراحی و توسعه نرم‌افزار، مشاوره و اجرای پروژه‌های GIS جهت برداشت میدانی، کدگذاری تجهیزات شبکه و تولید ژئودیتابیس‌های استاندارد مطابق آخرین دستورالعمل‌های توانیر.",
  deliverables: [
    "تولید و استانداردسازی ژئودیتابیس توانیر",
    "کدگذاری تجهیزات شبکه توزیع و فوق‌توزیع",
    "طراحی سامانه‌های تحت وب مکانی",
    "پاک‌سازی و کنترل کیفیت لایه‌های موجود",
  ],
};

const SECONDARY_SERVICES = [
  {
    image: solarImg,
    imageAlt: "نمای هوایی نیروگاه خورشیدی و پنل‌های فتوولتائیک فرداد نیرو",
    title: "نیروگاه‌های خورشیدی",
    desc: "طراحی، نظارت و اجرای نیروگاه‌های خورشیدی فتوولتائیک متصل به شبکه، از مطالعات امکان‌سنجی تا نصب، تست و بهره‌برداری پایدار.",
    deliverables: [
      "مطالعات امکان‌سنجی و طراحی مهندسی",
      "نظارت فنی بر نصب سازه، پنل و اینورترها",
      "اتصال به شبکه و بهینه‌سازی تولید",
    ],
  },
  {
    image: substationImg,
    imageAlt: "پست فوق‌توزیع و تجهیزات انتقال نیروی برق فرداد نیرو",
    title: "پست‌ها و خطوط انتقال نیرو",
    desc: "خدمات مهندسی، نظارت کارگاهی و اجرای پست‌ها و خطوط فوق‌توزیع ۱۳۲/۲۰ کیلوولت با انطباق کامل با استانداردهای اجرایی صنعت برق.",
    deliverables: [
      "مهندسی و طراحی پست‌های فوق‌توزیع و خطوط",
      "نظارت کارگاهی و کنترل کیفیت تجهیزات",
      "تست، راه‌اندازی و تحویل پروژه",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-[2000px] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="mb-12 flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
        <h2 className="text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl lg:text-4xl">
          خدمات تخصصی فرداد نیرو
        </h2>
        <p className="max-w-lg text-[15px] leading-7 text-ink-secondary">
          راهکارهای نرم‌افزاری و مهندسی برای شرکت‌های توزیع نیروی برق، برق
          منطقه‌ای و پیمانکاران اجرایی
        </p>
      </div>

      {/* Featured Row: Compact Proportional Image + Engineering Scope */}
      <article className="grid gap-8 border-b border-border pb-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-12">
        <div className="overflow-hidden rounded-xl border border-border bg-surface-raised">
          <img
            src={FEATURED_SERVICE.image}
            alt={FEATURED_SERVICE.imageAlt}
            className="h-56 w-full object-cover sm:h-64 lg:h-72"
          />
        </div>

        <div>
          <h3 className="text-2xl font-semibold leading-[1.38] text-ink sm:text-3xl">
            {FEATURED_SERVICE.title}
          </h3>
          <p className="mt-3 text-[15px] leading-8 text-ink-secondary">
            {FEATURED_SERVICE.desc}
          </p>

          <ul className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-2">
            {FEATURED_SERVICE.deliverables.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[14px] leading-7 text-ink"
              >
                <Check
                  size={16}
                  strokeWidth={1.75}
                  className="mt-1.5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <a
              href="#products"
              className="inline-flex h-11 items-center rounded-lg bg-ink px-5 text-[14px] font-medium text-dark-text transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98] motion-reduce:transition-none"
            >
              مشاهده سامانه کدگذاری
            </a>
          </div>
        </div>
      </article>

      {/* Secondary Row: Compact Side-by-Side Media & Deliverables */}
      <div className="mt-14 grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        {SECONDARY_SERVICES.map((service) => (
          <article key={service.title} className="flex flex-col justify-between">
            <div>
              <div className="overflow-hidden rounded-xl border border-border bg-surface-raised">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-52 w-full object-cover sm:h-60"
                />
              </div>

              <h3 className="mt-5 text-xl font-semibold leading-[1.4] text-ink sm:text-2xl">
                {service.title}
              </h3>
              <p className="mt-2.5 text-[15px] leading-8 text-ink-secondary">
                {service.desc}
              </p>

              <ul className="mt-5 space-y-2 border-t border-border pt-4 text-[14px] text-ink">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      strokeWidth={1.75}
                      className="mt-1.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6">
              <a
                href="#contact"
                className="text-[14px] font-medium text-ink underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent"
              >
                استعلام و مشاوره
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
