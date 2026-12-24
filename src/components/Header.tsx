import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpg";

const NAV_LINKS = [
  { href: "#services", label: "خدمات" },
  { href: "#products", label: "سامانه کدگذاری" },
  { href: "#standards", label: "استانداردها" },
  { href: "#faq", label: "سوالات متداول" },
  { href: "#contact", label: "تماس" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[2000px] items-center justify-between px-6 lg:px-10">
        {/* Brand */}
        <a href="#about" className="flex items-center gap-3 rounded-lg">
          <div className="h-9 w-9 overflow-hidden rounded-lg border border-border bg-ink">
            <img
              src={logo}
              alt="لوگوی فرداد، شرکت فرداد نیرو داده پردازان"
              className="h-full w-full object-cover"
              width={36}
              height={36}
            />
          </div>
          <span className="text-[16px] font-semibold text-ink">فرداد نیرو</span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="منوی اصلی" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface-raised hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center lg:flex">
          <a
            href="#contact"
            className="inline-flex h-10 items-center rounded-lg bg-ink px-4 text-[14px] font-medium text-dark-text transition-[background-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98] motion-reduce:transition-none"
          >
            درخواست مشاوره
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-border text-ink-secondary transition-colors duration-150 hover:bg-surface-raised hover:text-ink lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X size={18} strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <Menu size={18} strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="منوی موبایل"
          className="border-t border-border bg-paper px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="flex h-10 items-center rounded-lg px-3 text-[14px] font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface-raised hover:text-ink"
                >
                  {label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="flex h-10 items-center justify-center rounded-lg bg-ink px-4 text-[14px] font-medium text-dark-text transition-colors duration-150 hover:bg-ink-hover"
              >
                درخواست مشاوره
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
