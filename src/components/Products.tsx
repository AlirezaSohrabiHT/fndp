import { FileSpreadsheet, ShieldCheck, Layers } from "lucide-react";

const CAPABILITIES = [
  {
    title: "تولید خودکار کد توانیر",
    desc: "ساخت شناسه یکتا بر اساس منطقه، پست، فیدر و کلاس تجهیز بدون ورود دستی",
  },
  {
    title: "کنترل خودکار خطاها",
    desc: "شناسایی کدهای تکراری، مغایرت ولتاژ و فیلدهای ناقص پیش از تحویل به کارفرما",
  },
  {
    title: "سازگار با شرکت‌های برق",
    desc: "خروجی دقیقاً منطبق بر ساختار جداول شرکت‌های توزیع و برق منطقه‌ای",
  },
  {
    title: "کاهش ۹۰٪ خطای انسانی",
    desc: "طراحی‌شده برای واحدهای GIS، مهندسین مشاور و پیمانکاران اجرایی",
  },
];

const PIPELINE_STEPS = [
  {
    icon: FileSpreadsheet,
    stage: "ورودی",
    title: "برداشت میدانی یا فایل اکسل تجهیزات",
    desc: "اطلاعات پست‌ها، فیدرها و ترانسفورماتورها از فایل اکسل یا فرم استاندارد وارد سامانه می‌شود.",
    artifact: "فایل اکسل یا داده‌های برداشت میدانی",
  },
  {
    icon: ShieldCheck,
    stage: "پردازش در سامانه فرداد",
    title: "کدگذاری خودکار و اعتبارسنجی توانیر",
    desc: "کد یکتای هر تجهیز تولید شده و تمامی فیلدها با آخرین دستورالعمل توانیر تطبیق و کنترل می‌شوند.",
    artifact: "تطبیق ۱۰۰٪ با قواعد دستورالعمل توانیر",
  },
  {
    icon: Layers,
    stage: "خروجی نهایی",
    title: "ژئودیتابیس استاندارد آماده تحویل",
    desc: "لایه‌های مکانی و جداول توصیفی بدون نیاز به اصلاح دستی، آماده بارگذاری مستقیم در سامانه GIS هستند.",
    artifact: "بسته ژئودیتابیس استاندارد (.gdb)",
  },
];

export default function Products() {
  return (
    <section
      id="products"
      className="border-y border-border-dark bg-ink py-20 text-dark-text lg:py-24"
    >
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
          {/* Start (Right in RTL): Clear Product Value & Demo CTA */}
          <div>
            <h2 className="text-2xl font-semibold leading-[1.35] text-dark-text sm:text-3xl lg:text-4xl">
              سامانه کدگذاری آنلاین تجهیزات فرداد نیرو
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-8 text-dark-secondary sm:text-[16px]">
              راهکاری مهندسی برای خودکارسازی جمع‌آوری، کدگذاری و استانداردسازی
              اطلاعات مکانی صنعت برق. تیم شما داده‌های میدانی را وارد می‌کند و
              خروجی آماده بارگذاری در ژئودیتابیس توانیر را تحویل می‌گیرد.
            </p>

            <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-border-dark pt-7 sm:grid-cols-2">
              {CAPABILITIES.map((cap) => (
                <div key={cap.title}>
                  <h3 className="text-[15px] font-semibold text-dark-text">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-7 text-dark-secondary">
                    {cap.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-lg bg-dark-text px-6 text-[15px] font-medium text-ink transition-[background-color,transform] duration-150 hover:bg-surface active:scale-[0.98] motion-reduce:transition-none"
              >
                درخواست دمو سامانه
              </a>
            </div>
          </div>

          {/* End (Left in RTL): Zero-Click Scannable Input -> Process -> Output Flow */}
          <div className="overflow-hidden rounded-2xl border border-border-dark bg-ink-deep">
            <ol className="divide-y divide-border-dark">
              {PIPELINE_STEPS.map((item, idx) => {
                const isLast = idx === PIPELINE_STEPS.length - 1;
                return (
                  <li key={item.stage} className="p-6 sm:p-8">
                    <div className="flex items-start gap-4">
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                          isLast
                            ? "border-positive/30 bg-positive/10 text-positive"
                            : "border-border-dark bg-ink-raised text-accent-dark"
                        }`}
                      >
                        <item.icon
                          size={18}
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`text-[13px] font-medium ${
                              isLast ? "text-positive" : "text-accent-dark"
                            }`}
                          >
                            {item.stage}
                          </span>
                          <span className="tabular-nums text-[13px] text-dark-muted">
                            {item.artifact}
                          </span>
                        </div>

                        <h3 className="mt-1.5 text-[17px] font-semibold leading-[1.4] text-dark-text">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-[14px] leading-7 text-dark-secondary">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
