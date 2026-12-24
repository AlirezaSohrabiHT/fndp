import { Phone } from "lucide-react";

const OFFICES = [
  {
    city: "دفتر مشهد",
    region: "خراسان رضوی و شرق کشور",
    phoneDisplay: "۰۵۱ - ۹۱۰۹ ۸۴۸۰",
    phoneHref: "tel:+985191098480",
  },
  {
    city: "دفتر تهران",
    region: "تهران و پوشش سراسری پروژه‌ها",
    phoneDisplay: "۰۲۱ - ۹۱۰۹ ۸۴۸۰",
    phoneHref: "tel:+982191098480",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-border-dark bg-ink py-20 text-dark-text lg:py-24"
    >
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div>
            <h2 className="text-2xl font-semibold leading-[1.35] text-dark-text sm:text-3xl lg:text-4xl">
              آماده همکاری در پروژه‌های برق و <bdi>GIS</bdi> شما هستیم
            </h2>

            <p className="mt-4 max-w-xl text-[15px] leading-8 text-dark-secondary sm:text-[16px]">
              برای درخواست دمو سامانه کدگذاری آنلاین تجهیزات فرداد، مشاوره
              پروژه‌های نیروگاه خورشیدی یا استعلام مهندسی و اجرای پست‌های
              فوق‌توزیع، مستقیماً با کارشناسان فنی ما در دفاتر تهران و مشهد تماس
              بگیرید.
            </p>
          </div>

          <div className="divide-y divide-border-dark border-y border-border-dark">
            {OFFICES.map((office) => (
              <a
                key={office.city}
                href={office.phoneHref}
                className="flex flex-col justify-between gap-3 py-6 transition-colors duration-150 hover:bg-ink-raised/45 sm:flex-row sm:items-center sm:px-4"
              >
                <div className="flex items-center gap-4">
                  <Phone
                    size={18}
                    strokeWidth={1.5}
                    className="shrink-0 text-accent-dark"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="text-[17px] font-semibold text-dark-text">
                      {office.city}
                    </div>
                    <div className="mt-0.5 text-[14px] text-dark-muted">
                      {office.region}
                    </div>
                  </div>
                </div>

                <bdi
                  dir="ltr"
                  className="tabular-nums text-xl font-medium text-dark-text"
                >
                  {office.phoneDisplay}
                </bdi>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
