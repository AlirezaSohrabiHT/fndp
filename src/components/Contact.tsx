import { Phone, MapPin } from "lucide-react";

const OFFICES = [
  {
    city: "دفتر مشهد",
    phoneDisplay: "051 - 9109 8480",
    phoneHref: "tel:+985191098480",
  },
  {
    city: "دفتر تهران",
    phoneDisplay: "021 - 9109 8480",
    phoneHref: "tel:+982191098480",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-[2000px] px-6 pb-20 lg:px-10">
      <div className="grid gap-8 rounded-2xl border border-slate-200 bg-white p-8 lg:grid-cols-2 lg:p-12">
        {/* Right (RTL Start): Direct Contact Intro */}
        <div className="flex flex-col justify-center">
          <span className="text-xs font-semibold text-blue-700">ارتباط مستقیم با فرداد نیرو</span>
          <h2 className="mt-1 mb-4 text-2xl font-bold text-[#071a2b] sm:text-3xl">آغاز همکاری</h2>
          <p className="mb-6 max-w-lg text-sm leading-7 text-slate-600 sm:text-base">
            برای مشاوره در خصوص پروژه‌های اجرایی، درخواست دمو سامانه کدگذاری تجهیزات فرداد یا خدمات
            تخصصی GIS، کارشناسان فنی ما در دفاتر تهران و مشهد آماده پاسخگویی هستند.
          </p>

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <MapPin size={18} className="shrink-0 text-blue-700" aria-hidden="true" />
            <span>ارائه خدمات مهندسی و نرم‌افزاری در سراسر کشور (تهران و مشهد)</span>
          </div>
        </div>

        {/* Left (RTL End): Direct Phone Cards */}
        <div className="flex flex-col justify-center space-y-4">
          {OFFICES.map((office) => (
            <a
              key={office.city}
              href={office.phoneHref}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50/50 hover:shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#071a2b] text-white transition-transform duration-300 group-hover:scale-105 group-hover:bg-blue-700">
                  <Phone size={18} aria-hidden="true" />
                </div>
                <span className="text-sm font-bold text-[#071a2b]">{office.city}</span>
              </div>
              <span
                className="tabular-nums font-mono text-base font-semibold text-slate-800 transition-colors duration-200 group-hover:text-blue-800"
                dir="ltr"
              >
                {office.phoneDisplay}
              </span>
            </a>
          ))}

          <p className="pt-2 text-xs leading-6 text-slate-500">
            جهت هماهنگی جلسات فنی یا دریافت کاتالوگ خدمات، در ساعات اداری با شماره‌های فوق تماس بگیرید.
          </p>
        </div>
      </div>
    </section>
  );
}
