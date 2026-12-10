import { useEffect, useRef, useState } from "react";
import { Database, Sun, Zap, Cpu, ChevronLeft, ArrowLeft, Activity, ChevronDown } from "lucide-react";

type NodeId = "solar" | "substation" | "feeder" | "gis";

interface GridNode {
  id: NodeId;
  code: string;
  title: string;
  subtitle: string;
  telemetry: string;
  status: string;
  coords: string;
  href: string;
  actionLabel: string;
  icon: typeof Sun;
}

const GRID_NODES: GridNode[] = [
  {
    id: "gis",
    code: "GIS-01",
    title: "سامانه کدگذاری GIS",
    subtitle: "تجمیع، اعتبارسنجی و تولید خودکار ژئودیتابیس توانیر",
    telemetry: "TAVANIR-ID: IR-051-SUB-132KV-019 · SYNCED",
    status: "انطباق ۱۰۰٪ با توانیر",
    coords: "36.2605° N, 59.6168° E",
    href: "#products",
    actionLabel: "بررسی سامانه کدگذاری فرداد",
    icon: Database,
  },
  {
    id: "solar",
    code: "REN-02",
    title: "نیروگاه خورشیدی",
    subtitle: "طراحی، نظارت و اجرای نیروگاه‌های فتوولتائیک متصل به شبکه",
    telemetry: "GEN: 20.4 MW · INVERTER: 98.6% · GRID-SYNC: OK",
    status: "تولید پایدار انرژی",
    coords: "35.6892° N, 51.3890° E",
    href: "#services",
    actionLabel: "مشاهده خدمات نیروگاه خورشیدی",
    icon: Sun,
  },
  {
    id: "substation",
    code: "SUB-03",
    title: "پست فوق‌توزیع ۱۳۲/۲۰",
    subtitle: "مهندسی، نظارت و اجرای پست‌ها و خطوط انتقال نیرو",
    telemetry: "BUS: 132/20 kV · LOAD: 84% · RELAY: ARMED",
    status: "پایداری شبکه انتقال",
    coords: "36.2972° N, 59.6067° E",
    href: "#services",
    actionLabel: "مشاهده خدمات پست و انتقال",
    icon: Zap,
  },
  {
    id: "feeder",
    code: "MV-04",
    title: "فیدر و ترانس توزیع",
    subtitle: "برداشت میدانی، کدگذاری تجهیزات و انتقال به لایه GIS",
    telemetry: "FEEDER: F04-MV · TR: 400kVA · 128 CODED",
    status: "ثبت مکانی خودکار",
    coords: "35.7219° N, 51.3347° E",
    href: "#products",
    actionLabel: "مشاهده فرآیند کدگذاری",
    icon: Cpu,
  },
];

const METRICS = [
  { value: "۱۰۰٪", label: "انطباق با دستورالعمل توانیر" },
  { value: "۹۰٪", label: "کاهش خطای ورود داده GIS" },
  { value: "۲ دفتر", label: "فعال در تهران و مشهد" },
  { value: "سراسری", label: "پوشش پروژه‌های صنعت برق" },
];

const TYPEWRITER_LINES = [
  "هوشمندسازی صنعت برق و کدگذاری تجهیزات GIS توانیر",
  "طراحی، نظارت و اجرای نیروگاه‌های خورشیدی و پست‌های فوق‌توزیع",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [step, setStep] = useState<1 | 2>(1);
  const [activeId, setActiveId] = useState<NodeId>("gis");
  const [isPaused, setIsPaused] = useState(false);

  // Typewriter animation for Step 1
  const [lineIdx, setLineIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    const currentLine = TYPEWRITER_LINES[lineIdx];
    if (charCount < currentLine.length) {
      const t = window.setTimeout(() => setCharCount((c) => c + 1), 38);
      return () => window.clearTimeout(t);
    }
    const pause = window.setTimeout(() => {
      setLineIdx((i) => (i + 1) % TYPEWRITER_LINES.length);
      setCharCount(0);
    }, 2600);
    return () => window.clearTimeout(pause);
  }, [charCount, lineIdx]);

  // 2-step scroll lock listener
  useEffect(() => {
    function handleScroll() {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // rect.top starts at 0 and goes negative as we scroll down through the 200vh section
      const scrolledPast = -rect.top;
      const threshold = window.innerHeight * 0.25;
      setStep(scrolledPast >= threshold ? 2 : 1);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Auto-cycle GIS nodes in Step 2
  useEffect(() => {
    if (step !== 2 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = GRID_NODES.findIndex((n) => n.id === prev);
        return GRID_NODES[(idx + 1) % GRID_NODES.length].id;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [step, isPaused]);

  const activeNode = GRID_NODES.find((n) => n.id === activeId) ?? GRID_NODES[0];

  function handleSelectNode(id: NodeId) {
    setActiveId(id);
    setIsPaused(true);
  }

  function scrollToStep2() {
    if (!sectionRef.current) return;
    const top = sectionRef.current.offsetTop + window.innerHeight * 0.55;
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative h-[185vh] border-b border-slate-800 bg-[#05101d] text-white"
    >
      {/* Sticky Viewport-Locked Stage */}
      <div className="sticky top-0 flex h-screen min-h-[640px] items-center overflow-hidden">
        {/* Subtle Blueprint Grid Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.05) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative mx-auto w-full max-w-[2000px] px-6 lg:px-10">
          {/* STEP 1: Company Introduction with Animated Typewriter Text */}
          <div
            className={`transition-all duration-700 ease-out ${
              step === 1
                ? "relative z-10 translate-y-0 opacity-100"
                : "pointer-events-none absolute inset-x-6 top-1/2 -translate-y-1/2 opacity-0 lg:inset-x-10"
            }`}
          >
            <div className="mx-auto max-w-4xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-300">
                فرداد | شرکت فرداد نیرو داده پردازان
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.3] text-white sm:text-6xl lg:text-7xl">
                فرداد — فرداد نیرو داده پردازان
              </h1>

              {/* Typewriter Animated Subtitle */}
              <div className="mt-6 flex min-h-[3.5rem] items-center justify-center">
                <p className="text-lg font-bold text-sky-300 sm:text-2xl">
                  {TYPEWRITER_LINES[lineIdx].slice(0, charCount)}
                  <span className="mr-1 inline-block h-6 w-0.5 animate-pulse bg-sky-400 align-middle" />
                </p>
              </div>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                <strong className="font-semibold text-white">فرداد</strong> (فرداد نیرو) با ترکیب
                مهندسی برق قدرت و سامانه‌های اطلاعات مکانی (GIS)، راهکارهای تخصصی کدگذاری تجهیزات
                مطابق دستورالعمل توانیر، طراحی نیروگاه‌های خورشیدی و اجرای پست‌های فوق‌توزیع را
                در سراسر کشور ارائه می‌دهد.
              </p>

              <div className="mt-10 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={scrollToStep2}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-xl border border-sky-400/40 bg-sky-500/15 px-6 py-3 text-sm font-semibold text-sky-200 transition-all duration-300 hover:bg-sky-500/25 hover:text-white"
                >
                  <span>مشاهده نقشه زنده GIS و جزئیات فنی</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className="animate-bounce"
                  />
                </button>
                <span className="text-xs text-slate-400">
                  برای مشاهده معماری تعاملی شبکه به پایین اسکرول کنید
                </span>
              </div>
            </div>
          </div>

          {/* STEP 2: Revealed on Scroll Down (SVG Topology + Core Info) */}
          <div
            className={`transition-all duration-700 ease-out ${
              step === 2
                ? "relative z-10 translate-y-0 opacity-100"
                : "pointer-events-none absolute inset-x-6 top-1/2 -translate-y-1/2 translate-y-8 opacity-0 lg:inset-x-10"
            }`}
          >
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              {/* Right Column (RTL Start): Summary & CTAs */}
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 border-r-2 border-sky-400 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
                  معماری یکپارچه فرداد نیرو
                </div>

                <h2 className="text-2xl font-extrabold leading-[1.35] text-white sm:text-4xl lg:text-5xl">
                  از تولید انرژی خورشیدی تا کدگذاری دقیق GIS توانیر
                </h2>

                <p className="max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
                  روی هر بخش از نقشه کلیک کنید تا مشخصات فنی و خروجی لحظه‌ای{" "}
                  <strong className="font-semibold text-white">سامانه فرداد</strong> را مشاهده نمایید.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#products"
                    className="group inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-sky-400 hover:shadow-lg"
                  >
                    آشنایی با سامانه کدگذاری فرداد
                    <ChevronLeft
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:-translate-x-1.5"
                    />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
                  >
                    تماس با واحد فنی
                  </a>
                </div>
              </div>

              {/* Left Column (RTL End): Sleek GIS Spatial Topology Card */}
              <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                className="overflow-hidden rounded-2xl border border-slate-700/70 bg-[#071526] shadow-2xl"
              >
                {/* Header Bar */}
                <div className="flex items-center justify-between border-b border-slate-800/90 bg-slate-950/60 px-5 py-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                    <Activity size={15} className="text-emerald-400" aria-hidden="true" />
                    <span>معماری یکپارچه GIS و شبکه قدرت فرداد</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="hidden font-mono text-[11px] text-slate-400 sm:inline" dir="ltr">
                      {activeNode.coords}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300" dir="ltr">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {isPaused ? "SELECTED" : "LIVE"}
                    </span>
                  </div>
                </div>

                {/* Clean Architectural GIS SVG Canvas with RTL foreignObject Cards */}
                <div className="relative bg-[radial-gradient(circle_at_50%_45%,rgba(14,165,233,0.09),transparent_70%)] p-3 sm:p-4">
                  <svg
                    viewBox="0 0 640 320"
                    className="h-auto w-full select-none"
                    role="img"
                    aria-label="نمودار معماری GIS صنعت برق فرداد شامل نیروگاه خورشیدی، پست فوق‌توزیع، فیدر توزیع و سامانه کدگذاری GIS"
                  >
                    <defs>
                      <filter id="cardShadow" x="-15%" y="-15%" width="130%" height="140%">
                        <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#020617" floodOpacity="0.65" />
                      </filter>
                      <linearGradient id="lineSolar" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.85" />
                      </linearGradient>
                      <linearGradient id="lineGis" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
                        <stop offset="100%" stopColor="#34d399" stopOpacity="0.9" />
                      </linearGradient>
                    </defs>

                    {/* Subtle Topographic Contours */}
                    <g fill="none" stroke="rgba(148, 163, 184, 0.08)" strokeWidth="1">
                      <path d="M -20 70 Q 150 20, 320 75 T 660 60" />
                      <path d="M -20 165 Q 170 120, 340 175 T 660 150" />
                      <path d="M -20 260 Q 190 220, 360 270 T 660 250" />
                    </g>

                    {/* Connection Paths */}
                    <path
                      id="route-solar-sub"
                      d="M 195 82 C 250 82, 265 160, 320 160"
                      fill="none"
                      stroke="rgba(245, 158, 11, 0.22)"
                      strokeWidth="3"
                    />
                    <path
                      id="route-feeder-sub"
                      d="M 195 238 C 250 238, 265 160, 320 160"
                      fill="none"
                      stroke="rgba(34, 211, 238, 0.22)"
                      strokeWidth="3"
                    />
                    <path
                      id="route-sub-gis"
                      d="M 320 160 L 445 160"
                      fill="none"
                      stroke="rgba(52, 211, 153, 0.28)"
                      strokeWidth="3.5"
                    />
                    <path
                      id="route-solar-gis"
                      d="M 195 82 C 300 28, 425 44, 530 124"
                      fill="none"
                      stroke="rgba(52, 211, 153, 0.16)"
                      strokeWidth="2"
                    />
                    <path
                      id="route-feeder-gis"
                      d="M 195 238 C 300 292, 425 276, 530 196"
                      fill="none"
                      stroke="rgba(52, 211, 153, 0.16)"
                      strokeWidth="2"
                    />

                    {/* Animated Flow Lines */}
                    <path d="M 195 82 C 250 82, 265 160, 320 160" fill="none" stroke="url(#lineSolar)" strokeWidth="2" className="animate-grid-flow" />
                    <path d="M 195 238 C 250 238, 265 160, 320 160" fill="none" stroke="#22d3ee" strokeWidth="2" className="animate-grid-flow" />
                    <path d="M 320 160 L 445 160" fill="none" stroke="url(#lineGis)" strokeWidth="2.5" className="animate-grid-flow" />
                    <path d="M 195 82 C 300 28, 425 44, 530 124" fill="none" stroke="#34d399" strokeWidth="1.5" className="animate-grid-flow" />
                    <path d="M 195 238 C 300 292, 425 276, 530 196" fill="none" stroke="#34d399" strokeWidth="1.5" className="animate-grid-flow" />

                    {/* Moving Energy & Data Packets */}
                    <circle r="4" fill="#fbbf24">
                      <animateMotion dur="2.5s" repeatCount="indefinite">
                        <mpath href="#route-solar-sub" />
                      </animateMotion>
                    </circle>
                    <circle r="4" fill="#22d3ee">
                      <animateMotion dur="2.5s" repeatCount="indefinite">
                        <mpath href="#route-feeder-sub" />
                      </animateMotion>
                    </circle>
                    <circle r="4.5" fill="#34d399">
                      <animateMotion dur="1.8s" repeatCount="indefinite">
                        <mpath href="#route-sub-gis" />
                      </animateMotion>
                    </circle>
                    <circle r="3" fill="#6ee7b7">
                      <animateMotion dur="3.2s" repeatCount="indefinite">
                        <mpath href="#route-solar-gis" />
                      </animateMotion>
                    </circle>
                    <circle r="3" fill="#6ee7b7">
                      <animateMotion dur="3.2s" repeatCount="indefinite">
                        <mpath href="#route-feeder-gis" />
                      </animateMotion>
                    </circle>

                    {/* Node 1: Solar Plant (Top Left) */}
                    <g
                      transform="translate(20, 46)"
                      onClick={() => handleSelectNode("solar")}
                      className="cursor-pointer"
                      filter="url(#cardShadow)"
                    >
                      <rect
                        width="176"
                        height="72"
                        rx="14"
                        fill={activeId === "solar" ? "#13263d" : "#0b1a2d"}
                        stroke={activeId === "solar" ? "#f59e0b" : "rgba(148,163,184,0.22)"}
                        strokeWidth={activeId === "solar" ? 2 : 1}
                      />
                      <foreignObject x="0" y="0" width="176" height="72">
                        <div
                          dir="rtl"
                          className="flex h-full w-full items-center gap-2.5 px-3"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-500/15 text-amber-400">
                            <Sun size={18} aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1 text-right">
                            <div className="truncate text-[11px] font-bold text-slate-100">
                              نیروگاه خورشیدی
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] text-amber-400" dir="ltr">
                              REN-02 · 20 MW
                            </div>
                          </div>
                        </div>
                      </foreignObject>
                    </g>

                    {/* Node 2: Distribution Feeder (Bottom Left) */}
                    <g
                      transform="translate(20, 202)"
                      onClick={() => handleSelectNode("feeder")}
                      className="cursor-pointer"
                      filter="url(#cardShadow)"
                    >
                      <rect
                        width="176"
                        height="72"
                        rx="14"
                        fill={activeId === "feeder" ? "#13263d" : "#0b1a2d"}
                        stroke={activeId === "feeder" ? "#22d3ee" : "rgba(148,163,184,0.22)"}
                        strokeWidth={activeId === "feeder" ? 2 : 1}
                      />
                      <foreignObject x="0" y="0" width="176" height="72">
                        <div
                          dir="rtl"
                          className="flex h-full w-full items-center gap-2.5 px-3"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-cyan-500/15 text-cyan-400">
                            <Cpu size={18} aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1 text-right">
                            <div className="truncate text-[11px] font-bold text-slate-100">
                              فیدر و ترانس توزیع
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] text-cyan-400" dir="ltr">
                              MV-04 · 20 kV
                            </div>
                          </div>
                        </div>
                      </foreignObject>
                    </g>

                    {/* Node 3: Central Substation Hub */}
                    <g
                      transform="translate(320, 160)"
                      onClick={() => handleSelectNode("substation")}
                      className="cursor-pointer"
                      filter="url(#cardShadow)"
                    >
                      {activeId === "substation" && (
                        <circle cx="0" cy="0" r="56" fill="none" stroke="#38bdf8" strokeWidth="1.5" className="animate-pulse-ring" />
                      )}
                      <circle
                        cx="0"
                        cy="0"
                        r="48"
                        fill={activeId === "substation" ? "#13263d" : "#0b1a2d"}
                        stroke={activeId === "substation" ? "#38bdf8" : "rgba(56,189,248,0.4)"}
                        strokeWidth={activeId === "substation" ? 2.5 : 1.5}
                      />
                      <foreignObject x="-44" y="-44" width="88" height="88">
                        <div
                          dir="rtl"
                          className="flex h-full w-full flex-col items-center justify-center text-center"
                        >
                          <Zap size={16} className="mb-1 text-sky-400" aria-hidden="true" />
                          <div className="text-[10.5px] font-bold leading-tight text-slate-100">
                            پست فوق‌توزیع
                          </div>
                          <div className="mt-0.5 font-mono text-[8.5px] text-sky-400" dir="ltr">
                            132/20 kV
                          </div>
                        </div>
                      </foreignObject>
                    </g>

                    {/* Node 4: GIS Server Hub (Right) */}
                    <g
                      transform="translate(444, 124)"
                      onClick={() => handleSelectNode("gis")}
                      className="cursor-pointer"
                      filter="url(#cardShadow)"
                    >
                      <rect
                        width="176"
                        height="72"
                        rx="14"
                        fill={activeId === "gis" ? "#11292b" : "#0b1a2d"}
                        stroke={activeId === "gis" ? "#34d399" : "rgba(52,211,153,0.35)"}
                        strokeWidth={activeId === "gis" ? 2 : 1.5}
                      />
                      <foreignObject x="0" y="0" width="176" height="72">
                        <div
                          dir="rtl"
                          className="flex h-full w-full items-center gap-2.5 px-3"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                            <Database size={18} aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1 text-right">
                            <div className="truncate text-[11px] font-bold text-slate-100">
                              سامانه کدگذاری GIS
                            </div>
                            <div className="mt-0.5 font-mono text-[10px] text-emerald-400" dir="ltr">
                              GIS-01 · TAVANIR
                            </div>
                          </div>
                        </div>
                      </foreignObject>
                    </g>
                  </svg>
                </div>

                {/* Live Telemetry & Active Node Details */}
                <div className="border-t border-slate-800/90 bg-slate-950/80 p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-white">{activeNode.title}</span>
                        <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-slate-300" dir="ltr">
                          {activeNode.code}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-400">{activeNode.subtitle}</p>
                    </div>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                      {activeNode.status}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/90 px-3.5 py-2.5">
                    <code className="font-mono text-xs text-sky-300" dir="ltr">
                      {activeNode.telemetry}
                    </code>
                    <a
                      href={activeNode.href}
                      className="group inline-flex items-center gap-1 text-xs font-semibold text-sky-400 transition-colors hover:text-sky-300"
                    >
                      {activeNode.actionLabel}
                      <ArrowLeft
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:-translate-x-1"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Metrics Bar */}
            <div className="mt-8 grid grid-cols-2 divide-y divide-slate-800 overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/60 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:divide-x-reverse">
              {METRICS.map((m) => (
                <div
                  key={m.label}
                  className="p-4 text-center transition-colors duration-200 hover:bg-white/5"
                >
                  <div className="tabular-nums text-lg font-extrabold text-white sm:text-2xl">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
