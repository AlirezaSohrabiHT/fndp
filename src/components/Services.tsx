import { Globe, Sun, Zap, ArrowLeft } from "lucide-react";
import gisImg from "../assets/gis-analytics.jpg";
import solarImg from "../assets/solar.jpg";
import substationImg from "../assets/substation.jpg";

const SERVICES = [
  {
    num: "۰۱",
    icon: Globe,
    image: gisImg,
    imageAlt: "تحلیل داده‌های مکانی و نرم‌افزارهای GIS صنعت برق فرداد",
    title: "GIS و پایگاه‌های داده مکانی",
    desc: "طراحی و توسعه نرم‌افزار، مشاوره و اجرای پروژه‌های GIS جهت کدگذاری تجهیزات و انتقال اطلاعات به ژئودیتابیس‌های استاندارد توانیر.",
    deliverables: [
      "تولید و استانداردسازی ژئودیتابیس",
      "کدگذاری تجهیزات شبکه توزیع و فوق‌توزیع",
      "طراحی سامانه‌های تحت وب مکانی",
    ],
  },
  {
    num: "۰۲",
    icon: Sun,
    image: solarImg,
    imageAlt: "نمای هوایی نیروگاه خورشیدی و پنل‌های فتوولتائیک فرداد نیرو",
    title: "نیروگاه‌های خورشیدی",
    desc: "طراحی، نظارت و اجرای نیروگاه‌های خورشیدی با رویکرد تخصصی در حوزه انرژی‌های تجدیدپذیر، از مطالعات اولیه تا بهره‌برداری.",
    deliverables: [
      "مطالعات امکان‌سنجی و طراحی مهندسی",
      "نظارت فنی بر نصب و راه‌اندازی",
      "اتصال به شبکه و بهینه‌سازی تولید",
    ],
  },
  {
    num: "۰۳",
    icon: Zap,
    image: substationImg,
    imageAlt: "پست فوق‌توزیع و تجهیزات انتقال نیروی برق فرداد نیرو",
    title: "پست‌ها و خطوط انتقال",
    desc: "خدمات مهندسی، نظارت و اجرای پست‌ها و خطوط فوق‌توزیع با تضمین پایداری شبکه و رعایت دقیق استانداردهای صنعت برق.",
    deliverables: [
      "مهندسی و طراحی پست‌های فوق‌توزیع",
      "نظارت کارگاهی و کنترل کیفیت",
      "تست، راه‌اندازی و تحویل پروژه",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-[2000px] px-6 py-20 lg:px-10">
      <div className="mb-10 flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-semibold text-blue-700">دامنه فعالیت مهندسی فرداد</span>
          <h2 className="mt-1 text-2xl font-bold text-[#071a2b] sm:text-3xl">خدمات تخصصی فرداد نیرو</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-slate-600">
          راهکارهای جامع نرم‌افزاری و مهندسی برای پروژه‌های صنعت برق، شرکت‌های توزیع و برق منطقه‌ای.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.num}
            className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
          >
            <div>
              <div className="relative h-52 overflow-hidden border-b border-slate-200 bg-slate-100">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-md bg-[#071a2b]/85 px-2.5 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
                  {service.num}
                </span>
              </div>

              <div className="p-7 pb-4">
                <div className="mb-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#071a2b] transition-colors duration-300 group-hover:border-[#071a2b] group-hover:bg-[#071a2b] group-hover:text-white">
                    <service.icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold text-[#071a2b] transition-colors duration-200 group-hover:text-blue-800">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm leading-7 text-slate-600">{service.desc}</p>
              </div>
            </div>

            <div className="mx-7 mb-7">
              <ul className="space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 transition-transform duration-200 group-hover:translate-x-0.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 transition-colors duration-200 hover:text-blue-900"
              >
                استعلام و مشاوره این خدمت
                <ArrowLeft
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
