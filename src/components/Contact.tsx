import { useState } from "react";
import { Check, Copy, Phone } from "lucide-react";
import Reveal from "./Reveal";

const OFFICES = [
  {
    id: "tehran",
    city: "دفتر تهران",
    region: "تهران و پوشش سراسری پروژه‌ها",
    phoneDisplay: "۰۲۱ - ۹۱۰۹ ۸۴۸۰",
    phoneRaw: "02191098480",
    phoneHref: "tel:+982191098480",
  },
  {
    id: "mashhad",
    city: "دفتر مشهد",
    region: "خراسان رضوی و شرق کشور",
    phoneDisplay: "۰۵۱ - ۹۱۰۹ ۸۴۸۰",
    phoneRaw: "05191098480",
    phoneHref: "tel:+985191098480",
  },
];

export default function Contact() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border-dark bg-ink pb-14 pt-20 text-dark-text lg:pb-16 lg:pt-24"
    >
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold leading-[1.35] text-dark-text sm:text-3xl lg:text-4xl">
              آماده همکاری در پروژه‌های برق و <bdi>GIS</bdi> شما هستیم
            </h2>
            <p className="mt-4 text-[15px] leading-8 text-dark-secondary sm:text-[16px]">
              برای درخواست دمو سامانه کدگذاری، مشاوره نیروگاه‌های خورشیدی یا
              استعلام پست‌های فوق‌توزیع، مستقیماً با کارشناسان فنی ما تماس
              بگیرید.
            </p>
          </div>
        </Reveal>

        {/* Clean Symmetrical 2-Column Office Band */}
        <Reveal delay={80}>
          <div className="mt-10 grid overflow-hidden rounded-xl border border-border-dark bg-ink-deep divide-y divide-border-dark md:grid-cols-2 md:divide-x md:divide-x-reverse md:divide-y-0">
            {OFFICES.map((office) => {
              const isCopied = copiedId === office.id;
              return (
                <div
                  key={office.id}
                  className="flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center sm:p-9"
                >
                  <div>
                    <div className="text-[18px] font-semibold text-dark-text">
                      {office.city}
                    </div>
                    <div className="mt-1 text-[14px] text-dark-muted">
                      {office.region}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                    <a
                      href={office.phoneHref}
                      className="inline-flex items-center gap-2.5 text-dark-text transition-colors duration-150 hover:text-accent-dark"
                    >
                      <Phone
                        size={17}
                        strokeWidth={1.5}
                        className="shrink-0 text-accent-dark"
                        aria-hidden="true"
                      />
                      <bdi
                        dir="ltr"
                        className="tabular-nums text-xl font-semibold sm:text-2xl"
                      >
                        {office.phoneDisplay}
                      </bdi>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopy(office.id, office.phoneRaw)}
                      aria-label={`کپی شماره ${office.city}`}
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border-dark text-dark-secondary transition-colors duration-150 hover:border-accent-dark hover:text-dark-text"
                    >
                      {isCopied ? (
                        <Check
                          size={15}
                          strokeWidth={1.75}
                          className="text-positive"
                          aria-hidden="true"
                        />
                      ) : (
                        <Copy size={15} strokeWidth={1.5} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
