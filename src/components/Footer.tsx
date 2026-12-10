export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 text-sm text-slate-500">
      <div className="mx-auto flex max-w-[2000px] flex-col items-center justify-between gap-6 px-6 md:flex-row lg:px-10">
        <div className="flex flex-col items-center gap-2 text-center md:items-start md:text-right">
          <div className="flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <span className="font-bold text-[#071a2b]">فرداد | شرکت فرداد نیرو داده پردازان</span>
            <span className="hidden text-slate-300 md:inline">|</span>
            <p className="text-xs text-slate-500">© ۱۴۰۵ تمامی حقوق محفوظ است.</p>
          </div>

          <nav aria-label="دسترسی سریع فوتر" className="flex flex-wrap justify-center gap-4 pt-1 text-xs text-slate-600">
            <a href="#about" className="transition-colors hover:text-blue-700">درباره فرداد</a>
            <a href="#services" className="transition-colors hover:text-blue-700">خدمات</a>
            <a href="#products" className="transition-colors hover:text-blue-700">سامانه کدگذاری</a>
            <a href="#standards" className="transition-colors hover:text-blue-700">مزایای فرداد نیرو</a>
            <a href="#faq" className="transition-colors hover:text-blue-700">سوالات متداول</a>
            <a href="#contact" className="transition-colors hover:text-blue-700">تماس با ما</a>
          </nav>
        </div>

        <a
          referrerPolicy="origin"
          target="_blank"
          rel="noopener noreferrer"
          href="https://trustseal.enamad.ir/?id=679330&Code=dKgihrGGXhINkcijwKPhlQzDBZp6mCvX"
          aria-label="نماد اعتماد الکترونیکی"
          className="inline-block transition-transform duration-300 hover:scale-105"
        >
          <img
            referrerPolicy="origin"
            src="https://trustseal.enamad.ir/logo.aspx?id=679330&Code=dKgihrGGXhINkcijwKPhlQzDBZp6mCvX"
            alt="نماد اعتماد الکترونیکی فرداد - شرکت فرداد نیرو داده پردازان"
            className="h-16 w-auto cursor-pointer"
          />
        </a>
      </div>
    </footer>
  );
}
