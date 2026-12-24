import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "شرکت فرداد (فرداد نیرو داده پردازان) چه خدماتی ارائه می‌دهد؟",
    a: "فرداد در سه حوزه تخصصی فعالیت می‌کند: ۱) طراحی نرم‌افزارهای GIS و کدگذاری تجهیزات صنعت برق مطابق استاندارد توانیر، ۲) طراحی، نظارت و اجرای نیروگاه‌های خورشیدی، و ۳) مهندسی، نظارت و اجرای پست‌ها و خطوط فوق‌توزیع.",
  },
  {
    q: "سامانه کدگذاری آنلاین تجهیزات فرداد چه مشکلی را حل می‌کند؟",
    a: "کدگذاری دستی تجهیزات شبکه برق و آماده‌سازی جداول ژئودیتابیس توانیر زمان‌بر و مستعد خطای انسانی است. سامانه کدگذاری آنلاین فرداد نیرو این فرآیند را به‌صورت خودکار انجام می‌دهد، کدها را اعتبارسنجی می‌کند و خطای ورود داده را تا ۹۰٪ کاهش می‌دهد.",
  },
  {
    q: "آیا خروجی‌های نرم‌افزار GIS فرداد با استاندارد شرکت‌های برق منطقه‌ای و توزیع سازگار است؟",
    a: "بله، ساختار جداول، نام‌گذاری فیلدها و قوانین کدگذاری در سامانه فرداد دقیقاً مطابق با آخرین دستورالعمل‌های توانیر طراحی شده و مستقیماً در ژئودیتابیس‌های شرکت‌های توزیع و برق منطقه‌ای قابل بارگذاری است.",
  },
  {
    q: "فرداد نیرو در چه شهرهایی دفتر دارد و خدمات را به کدام مناطق ارائه می‌دهد؟",
    a: "فرداد نیرو دارای دفاتر فعال در تهران و مشهد است و خدمات مهندسی، نرم‌افزاری و مشاوره پروژه‌های GIS، خورشیدی و فوق‌توزیع را به کارفرمایان و پیمانکاران در سراسر ایران ارائه می‌دهد.",
  },
  {
    q: "چگونه می‌توانیم دمو سامانه کدگذاری یا مشاوره پروژه دریافت کنیم؟",
    a: "می‌توانید از طریق تماس مستقیم با دفاتر مشهد (۰۵۱-۹۱۰۹۸۴۸۰) و تهران (۰۲۱-۹۱۰۹۸۴۸۰) در بخش تماس همین صفحه با تیم فنی فرداد در ارتباط باشید.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="mx-auto max-w-[2000px] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <h2 className="text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl lg:text-4xl">
            سوالات متداول
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-8 text-ink-secondary">
            پاسخ به مهم‌ترین سوالات کارفرمایان، واحدهای <bdi>GIS</bdi> و
            پیمانکاران صنعت برق درباره خدمات و سامانه کدگذاری فرداد
          </p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-start transition-colors duration-150 hover:text-accent"
                >
                  <span className="text-[16px] font-medium text-ink sm:text-[17px]">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`shrink-0 text-ink-muted transition-transform duration-200 motion-reduce:transition-none ${
                      isOpen ? "rotate-180 text-accent" : ""
                    }`}
                  />
                </button>
                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-6 pe-8 text-[15px] leading-8 text-ink-secondary">
                      {item.a}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
