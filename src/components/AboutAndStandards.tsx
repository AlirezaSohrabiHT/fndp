import { ShieldCheck, Cpu, Map, Headphones, ArrowLeft } from "lucide-react";

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: "انطباق کامل با استانداردهای توانیر",
    desc: "تمامی خروجی‌های کدگذاری و لایه‌های ژئودیتابیس در فرداد نیرو دقیقاً بر اساس آخرین دستورالعمل‌های شرکت توانیر تولید و کنترل می‌شوند.",
  },
  {
    icon: Cpu,
    title: "اتوماسیون و حذف خطای انسانی",
    desc: "جایگزینی ورود دستی و زمان‌بر داده‌ها با الگوریتم‌های اعتبارسنجی هوشمند در سامانه کدگذاری آنلاین تجهیزات فرداد.",
  },
  {
    icon: Map,
    title: "تلفیق مهندسی برق و GIS",
    desc: "تیم تخصصی فرداد ترکیبی از مهندسان برق قدرت و متخصصان سامانه‌های اطلاعات مکانی است که نیازهای واقعی شبکه را می‌شناسند.",
  },
  {
    icon: Headphones,
    title: "پشتیبانی پروژه‌ها در سراسر کشور",
    desc: "ارائه خدمات مشاوره، اجرا و پشتیبانی فنی به شرکت‌های توزیع، برق منطقه‌ای، مهندسین مشاور و پیمانکاران از دفاتر مشهد و تهران.",
  },
];

export default function AboutAndStandards() {
  return (
    <section id="standards" className="border-y border-slate-200 bg-white py-20">
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold text-blue-700">چرا فرداد نیرو؟</span>
            <h2 className="mt-1 text-2xl font-bold text-[#071a2b] sm:text-3xl">
              مزیت مهندسی فرداد در پروژه‌های برق و GIS
            </h2>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              <strong className="font-semibold text-slate-900">فرداد</strong> (شرکت فرداد نیرو داده پردازان)
              با تمرکز بر هوشمندسازی زیرساخت‌های انرژی، فاصله میان داده‌های میدانی، نرم‌افزارهای GIS و
              استانداردهای اجرایی صنعت برق را از میان برمی‌دارد.
            </p>
          </div>

          <a
            href="#contact"
            className="group inline-flex w-fit items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-5 py-2.5 text-sm font-semibold text-[#071a2b] transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400 hover:bg-blue-50"
          >
            دریافت مشاوره تخصصی
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />
          </a>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ADVANTAGES.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-white hover:shadow-lg"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-blue-700 transition-all duration-300 group-hover:scale-105 group-hover:border-[#071a2b] group-hover:bg-[#071a2b] group-hover:text-white">
                <item.icon size={22} aria-hidden="true" />
              </div>
              <h3 className="mb-2 text-base font-bold text-[#071a2b] transition-colors duration-200 group-hover:text-blue-800">
                {item.title}
              </h3>
              <p className="text-sm leading-7 text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
