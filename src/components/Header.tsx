import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.jpg";

const NAV_LINKS = [
  { href: "#about", label: "درباره فرداد" },
  { href: "#services", label: "خدمات" },
  { href: "#products", label: "سامانه کدگذاری" },
  { href: "#standards", label: "چرا فرداد نیرو" },
  { href: "#faq", label: "سوالات متداول" },
  { href: "#contact", label: "تماس با ما" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[2000px] items-center justify-between px-6 py-3.5 lg:px-10">
        {/* Brand */}
        <a
          href="#about"
          className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        >
          <div className="h-10 w-10 overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition-transform duration-300 group-hover:scale-105">
            <img
              src={logo}
              alt="لوگوی فرداد - شرکت فرداد نیرو داده پردازان"
              className="h-full w-full object-cover"
              width={40}
              height={40}
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-bold text-[#071a2b] transition-colors duration-200 group-hover:text-blue-800">
              فرداد <span className="font-medium text-slate-600">| فرداد نیرو</span>
            </span>
            <span className="text-xs text-slate-500">شرکت فرداد نیرو داده پردازان</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="منوی اصلی" className="hidden items-center gap-1 lg:flex">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-all duration-200 hover:bg-slate-100 hover:text-[#071a2b]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mr-3 rounded-lg bg-[#071a2b] px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-900 hover:shadow-md"
          >
            درخواست مشاوره
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 transition-colors duration-200 hover:bg-slate-100 lg:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <nav
          id="mobile-nav"
          aria-label="منوی موبایل"
          className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setIsOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-[#071a2b]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
