export default function Footer() {
  return (
    <footer className="bg-ink pb-12 pt-2 text-[14px] text-dark-muted">
      <div className="mx-auto max-w-[2000px] px-6 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-8 border-t border-border-dark pt-10 md:flex-row">
          <div className="flex flex-col items-center gap-3 text-center md:items-start md:text-start">
            <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <span className="font-semibold text-dark-text">
                فرداد نیرو داده پردازان
              </span>
              <span className="hidden text-border-dark-strong md:inline">|</span>
              <p className="text-[13px] text-dark-muted">
                © ۱۴۰۵ تمامی حقوق محفوظ است
              </p>
            </div>

            <nav
              aria-label="دسترسی سریع فوتر"
              className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] text-dark-secondary"
            >
              <a
                href="#about"
                className="transition-colors duration-150 hover:text-dark-text"
              >
                درباره فرداد
              </a>
              <a
                href="#services"
                className="transition-colors duration-150 hover:text-dark-text"
              >
                خدمات مهندسی
              </a>
              <a
                href="#products"
                className="transition-colors duration-150 hover:text-dark-text"
              >
                سامانه کدگذاری
              </a>
              <a
                href="#standards"
                className="transition-colors duration-150 hover:text-dark-text"
              >
                استانداردها
              </a>
              <a
                href="#faq"
                className="transition-colors duration-150 hover:text-dark-text"
              >
                سوالات متداول
              </a>
              <a
                href="#contact"
                className="transition-colors duration-150 hover:text-dark-text"
              >
                تماس با ما
              </a>
            </nav>
          </div>

          <a
            referrerPolicy="origin"
            target="_blank"
            rel="noopener noreferrer"
            href="https://trustseal.enamad.ir/?id=679330&Code=dKgihrGGXhINkcijwKPhlQzDBZp6mCvX"
            aria-label="نماد اعتماد الکترونیکی"
            className="inline-block rounded-lg border border-border-dark bg-surface p-2 transition-colors duration-150 hover:border-border-dark-strong"
          >
            <img
              referrerPolicy="origin"
              src="https://trustseal.enamad.ir/logo.aspx?id=679330&Code=dKgihrGGXhINkcijwKPhlQzDBZp6mCvX"
              alt="نماد اعتماد الکترونیکی فرداد، شرکت فرداد نیرو داده پردازان"
              className="h-16 w-auto cursor-pointer"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
