import standardsGisImg from "../assets/standards-gis.jpg";
import nationwideGridImg from "../assets/nationwide-grid.jpg";
import Reveal from "./Reveal";

export default function AboutAndStandards() {
  return (
    <section
      id="standards"
      className="border-b border-border bg-surface py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        {/* Split Editorial Header matching Hero/Services cadence */}
        <Reveal>
          <div className="grid gap-6 pb-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
            <h2 className="text-2xl font-semibold leading-[1.35] text-ink sm:text-3xl lg:text-4xl">
              مزیت مهندسی فرداد در پروژه‌های برق و <bdi>GIS</bdi>
            </h2>
            <p className="text-[15px] leading-8 text-ink-secondary sm:text-[16px]">
              شرکت فرداد نیرو داده پردازان با تمرکز بر هوشمندسازی زیرساخت‌های
              انرژی، فاصله میان داده‌های میدانی، نرم‌افزارهای <bdi>GIS</bdi> و
              استانداردهای اجرایی صنعت برق را از میان برمی‌دارد.
            </p>
          </div>
        </Reveal>

        {/* Cohesive 12-Column Rounded Bento aligned with site tokens */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Block 1 (7 cols): Tavanir Compliance with standards-gis photo */}
          <Reveal className="lg:col-span-7">
            <article className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-xl border border-border-dark bg-ink p-8 text-dark-text sm:p-10">
              <img
                src={standardsGisImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
              />
              <div className="relative z-10 flex items-baseline justify-between gap-4">
                <span className="tabular-nums text-4xl font-semibold text-accent-dark sm:text-5xl">
                  ۱۰۰٪
                </span>
                <span className="text-[13px] text-dark-secondary">
                  دستورالعمل شرکت توانیر
                </span>
              </div>

              <div className="relative z-10 mt-10 max-w-xl">
                <h3 className="text-xl font-semibold leading-[1.38] text-dark-text sm:text-2xl">
                  انطباق کامل با استانداردهای توانیر
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-dark-secondary">
                  تمامی خروجی‌های کدگذاری و لایه‌های ژئودیتابیس در فرداد نیرو بر
                  اساس آخرین دستورالعمل‌های شرکت توانیر تولید و کنترل می‌شوند.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Block 2 (5 cols): Automation Before/After */}
          <Reveal delay={80} className="lg:col-span-5">
            <article className="flex h-full min-h-[320px] flex-col justify-between rounded-xl border border-border bg-surface-raised p-8 sm:p-10">
              <div>
                <h3 className="text-xl font-semibold leading-[1.38] text-ink sm:text-2xl">
                  اتوماسیون و حذف خطای انسانی
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-ink-secondary">
                  جایگزینی ورود دستی و زمان‌بر داده‌ها با قواعد اعتبارسنجی خودکار
                  در سامانه کدگذاری آنلاین تجهیزات فرداد.
                </p>
              </div>

              <div className="mt-8 space-y-3 border-t border-border pt-6 text-[14px]">
                <div className="flex items-center justify-between gap-4 text-ink-muted line-through">
                  <span>ورود دستی در اکسل</span>
                  <span>خطاپذیر و زمان‌بر</span>
                </div>
                <div className="flex items-center justify-between gap-4 font-semibold text-ink">
                  <span>اعتبارسنجی خودکار فرداد</span>
                  <span className="tabular-nums text-accent">کاهش ۹۰٪ خطا</span>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Block 3 (5 cols): Plain typographic discipline subtitle */}
          <Reveal delay={60} className="lg:col-span-5">
            <article className="flex h-full min-h-[300px] flex-col justify-between rounded-xl border border-border bg-paper p-8 sm:p-10">
              <div className="border-b border-border pb-4 text-[13px] font-medium text-ink-muted">
                مهندسی برق قدرت در کنار سامانه‌های اطلاعات مکانی <bdi>GIS</bdi>
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold leading-[1.38] text-ink sm:text-2xl">
                  تلفیق مهندسی برق و <bdi>GIS</bdi>
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-ink-secondary">
                  تیم تخصصی فرداد ترکیبی از مهندسان برق قدرت و متخصصان سامانه‌های
                  اطلاعات مکانی است که نیازهای واقعی شبکه را می‌شناسند.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Block 4 (7 cols): Nationwide Support with transmission-tower photo */}
          <Reveal delay={120} className="lg:col-span-7">
            <article className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-border-dark bg-ink-deep p-8 text-dark-text sm:p-10">
              <img
                src={nationwideGridImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
              />
              <div className="relative z-10 border-b border-border-dark pb-4 text-[13px] font-medium text-accent-dark">
                پوشش سراسری از دفاتر تهران و مشهد
              </div>

              <div className="relative z-10 mt-8 max-w-xl">
                <h3 className="text-xl font-semibold leading-[1.38] text-dark-text sm:text-2xl">
                  پشتیبانی پروژه‌ها در سراسر کشور
                </h3>
                <p className="mt-3 text-[15px] leading-8 text-dark-secondary">
                  ارائه خدمات مشاوره، اجرا و پشتیبانی فنی به شرکت‌های توزیع، برق
                  منطقه‌ای، مهندسین مشاور و پیمانکاران از دفاتر مشهد و تهران.
                </p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
