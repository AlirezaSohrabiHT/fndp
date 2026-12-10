import { useState } from "react";
import { CheckCircle2, ArrowLeft, Database, FileCheck2, Layers } from "lucide-react";
import gisImg from "../assets/gis-analytics.jpg";

const FEATURES = [
  "تولید خودکار جداول کدگذاری مطابق دستورالعمل توانیر",
  "پشتیبانی از ساختار دیتابیس‌های شرکت‌های برق منطقه‌ای و توزیع",
  "کاهش ۹۰٪ خطاهای انسانی در ورود و تطبیق داده‌های مکانی",
  "مناسب برای واحدهای GIS، مهندسین مشاور و پیمانکاران اجرایی",
];

const WORKFLOW_STEPS = [
  {
    icon: Database,
    step: "گام اول",
    title: "ورود مشخصات تجهیزات شبکه",
    desc: "ثبت اطلاعات فنی پست‌ها، فیدرها و تجهیزات خط به‌صورت ساختاریافته",
    previewLabel: "ورودی نمونه تجهیز",
    previewCode: "REGION: 051 | SUBSTATION: MV-20KV | FEEDER: F04",
  },
  {
    icon: FileCheck2,
    step: "گام دوم",
    title: "تولید و اعتبارسنجی کد استاندارد",
    desc: "تطبیق خودکار با قواعد کدگذاری توانیر و جلوگیری از خطای تکراری",
    previewLabel: "خروجی کد اعتبارسنجی‌شده",
    previewCode: "TAVANIR-ID: IR-051-SUB-20KV-00418 [VALIDATED]",
  },
  {
    icon: Layers,
    step: "گام سوم",
    title: "خروجی ژئودیتابیس و لایه GIS",
    desc: "آماده‌سازی مستقیم جداول و لایه‌ها برای بارگذاری در سامانه GIS",
    previewLabel: "بسته نهایی ژئودیتابیس",
    previewCode: "EXPORT: FNDP_Tavanir_Grid.gdb (FeatureClass Ready)",
  },
];

export default function Products() {
  const [activeStep, setActiveStep] = useState(0);
  const current = WORKFLOW_STEPS[activeStep];

  return (
    <section id="products" className="mx-auto max-w-[2000px] px-6 pb-20 lg:px-10">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid lg:grid-cols-2">
        {/* Right (RTL Start): Product Details */}
        <div className="flex flex-col justify-between p-8 lg:p-12">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              محصول نرم‌افزاری شاخص فرداد
            </div>

            <h2 className="mb-4 text-2xl font-bold text-[#071a2b] sm:text-3xl">
              سامانه کدگذاری آنلاین تجهیزات فرداد نیرو
            </h2>

            <p className="mb-8 text-sm leading-7 text-slate-600 sm:text-base">
              راهکاری مهندسی برای خودکارسازی فرآیند جمع‌آوری، کدگذاری و استانداردسازی اطلاعات مکانی صنعت برق.
              خروجی‌های این سامانه دقیقاً مطابق دستورالعمل‌های توانیر تولید و آماده بهره‌برداری می‌شوند.
            </p>

            <ul className="space-y-3.5">
              {FEATURES.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                  <span className="text-sm font-medium text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#071a2b] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-900 hover:shadow-md"
            >
              درخواست دمو سامانه کدگذاری
              <ArrowLeft
                size={16}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1.5"
              />
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-slate-600 transition-colors duration-200 hover:text-blue-800"
            >
              سوالات فنی درباره سامانه
            </a>
          </div>
        </div>

        {/* Left (RTL End): Interactive Technical Workflow + Visual */}
        <div className="flex flex-col justify-between border-t border-slate-200 bg-[#071a2b] p-8 text-white lg:border-r lg:border-t-0 lg:p-12">
          <div>
            <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-sm font-bold text-white">مراحل تعاملی کدگذاری در سامانه فرداد</span>
              <span className="font-mono text-xs text-slate-400" dir="ltr">
                FNDP GIS-CODER
              </span>
            </div>

            <div className="mb-5 overflow-hidden rounded-xl border border-white/10 bg-slate-900">
              <div className="group relative h-44 overflow-hidden">
                <img
                  src={gisImg}
                  alt="نمایش داشبورد تحلیل داده‌های مکانی و ژئودیتابیس فرداد"
                  className="h-full w-full object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071a2b] via-transparent to-transparent" />
                <span className="absolute bottom-3 right-3 rounded bg-white/10 px-2.5 py-1 text-xs text-slate-200 backdrop-blur-sm">
                  برای مشاهده خروجی، هر گام را انتخاب کنید
                </span>
              </div>
            </div>

            {/* Live Selected Step Output Preview */}
            <div className="mb-5 rounded-xl border border-blue-400/30 bg-slate-950/70 p-4">
              <div className="mb-1 text-xs text-blue-300">{current.previewLabel}</div>
              <div className="overflow-x-auto font-mono text-xs text-emerald-300" dir="ltr">
                {current.previewCode}
              </div>
            </div>
          </div>

          <div className="space-y-3" role="tablist" aria-label="مراحل کار سامانه کدگذاری">
            {WORKFLOW_STEPS.map((item, idx) => {
              const isActive = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveStep(idx)}
                  className={`group flex w-full cursor-pointer items-start gap-4 rounded-xl border p-4 text-right transition-all duration-300 ${
                    isActive
                      ? "border-blue-400/60 bg-white/10 shadow-md"
                      : "border-white/10 bg-white/5 hover:-translate-x-1 hover:border-blue-400/30 hover:bg-white/10"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? "bg-blue-600 text-white" : "bg-blue-500/15 text-blue-300"
                    }`}
                  >
                    <item.icon size={20} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-blue-300">{item.step}</div>
                    <h3 className="mt-0.5 text-sm font-bold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs leading-6 text-slate-300">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
