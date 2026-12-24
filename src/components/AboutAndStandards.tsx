import { ShieldCheck, Cpu, Map, Headphones } from "lucide-react";

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: "انطباق کامل با استانداردهای توانیر",
    desc: "تمامی خروجی‌های کدگذاری و لایه‌های ژئودیتابیس در فرداد نیرو بر اساس آخرین دستورالعمل‌های شرکت توانیر تولید و کنترل می‌شوند.",
  },
  {
    icon: Cpu,
    title: "اتوماسیون و حذف خطای انسانی",
    desc: "جایگزینی ورود دستی و زمان‌بر داده‌ها با قواعد اعتبارسنجی خودکار در سامانه کدگذاری آنلاین تجهیزات فرداد.",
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
    <section
      id="standards"
      className="border-b border-border bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-start lg:gap-16">
          {/* Start (Right in RTL): Sticky Editorial Manifesto */}
          <div className="lg:sticky lg:top-28">
            <h2 className="text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl lg:text-4xl">
              مزیت مهندسی فرداد در پروژه‌های برق و <bdi>GIS</bdi>
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-8 text-ink-secondary sm:text-[16px]">
              شرکت فرداد نیرو داده پردازان با تمرکز بر هوشمندسازی زیرساخت‌های
              انرژی، فاصله میان داده‌های میدانی، نرم‌افزارهای <bdi>GIS</bdi> و
              استانداردهای اجرایی صنعت برق را از میان برمی‌دارد.
            </p>
          </div>

          {/* End (Left in RTL): Open Hairline-Divided 2x2 Grid */}
          <div className="grid border-t border-border sm:grid-cols-2">
            {ADVANTAGES.map((item, idx) => (
              <div
                key={item.title}
                className={`border-b border-border py-8 sm:px-8 ${
                  idx % 2 === 0 ? "sm:ps-0" : "sm:border-s sm:pe-0"
                }`}
              >
                <item.icon
                  size={20}
                  strokeWidth={1.5}
                  className="text-accent"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-[18px] font-semibold leading-[1.4] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-8 text-ink-secondary sm:text-[15px]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
