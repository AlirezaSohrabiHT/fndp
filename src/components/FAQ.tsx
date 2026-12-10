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
    a: "می‌توانید از طریق فرم درخواست مشاوره در همین صفحه یا تماس مستقیم با دفاتر مشهد (051-91098480) و تهران (021-91098480) با تیم فنی فرداد در ارتباط باشید.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto max-w-[2000px] px-6 pb-20 lg:px-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 lg:p-12">
        <div className="mb-8 max-w-2xl">
          <span className="text-xs font-semibold text-blue-700">پرسش‌های پرتکرار</span>
          <h2 className="mt-1 text-2xl font-bold text-[#071a2b] sm:text-3xl">
            سوالات متداول درباره فرداد و فرداد نیرو
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            پاسخ به مهم‌ترین سوالات کارفرمایان، واحدهای GIS و پیمانکاران صنعت برق درباره خدمات و سامانه فرداد.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-right transition-colors duration-200 hover:text-blue-800"
                >
                  <span className="text-sm font-bold text-[#071a2b] group-hover:text-blue-800 sm:text-base">
                    {item.q}
                  </span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-slate-500 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-blue-700" : ""
                    }`}
                  />
                </button>
                <div
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pb-4 pl-8 text-sm leading-7 text-slate-600">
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
