import { useEffect, useRef, useState } from "react";
import MagneticLink from "./MagneticLink";
import solarPoster from "../assets/solar.jpg";
import substationPoster from "../assets/substation.jpg";
import gisPoster from "../assets/gis-analytics.jpg";

const REEL_CLIPS = [
  { id: "reel-1", src: "/videos/hero-reel-1.mp4", poster: solarPoster },
  { id: "reel-2", src: "/videos/hero-reel-2.mp4", poster: substationPoster },
  { id: "reel-3", src: "/videos/hero-reel-3.mp4", poster: gisPoster },
];

const METRICS = [
  { value: "۱۰۰٪", label: "انطباق با دستورالعمل کدگذاری توانیر" },
  { value: "۹۰٪", label: "کاهش خطای انسانی در ورود داده GIS" },
  { value: "۲ دفتر", label: "مستقر در تهران و مشهد" },
  { value: "سراسری", label: "پوشش پروژه‌های توزیع و برق منطقه‌ای" },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const fxLayerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const transitioningRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [cursorActive, setCursorActive] = useState(false);

  // Smooth mouse-follow spotlight & grid reveal
  useEffect(() => {
    const section = sectionRef.current;
    const fxLayer = fxLayerRef.current;
    if (!section || !fxLayer) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let targetX = section.clientWidth * 0.5;
    let targetY = section.clientHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    function animate() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      if (fxLayer) {
        fxLayer.style.setProperty("--mx", `${currentX}px`);
        fxLayer.style.setProperty("--my", `${currentY}px`);
      }
      rafId = window.requestAnimationFrame(animate);
    }

    function handleMove(e: MouseEvent) {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      setCursorActive(true);
    }

    function handleLeave() {
      setCursorActive(false);
    }

    rafId = window.requestAnimationFrame(animate);
    section.addEventListener("mousemove", handleMove, { passive: true });
    section.addEventListener("mouseleave", handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      section.removeEventListener("mousemove", handleMove);
      section.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  // Seamless continuous background reel (no user-facing video controls)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    videoRefs.current.forEach((video, idx) => {
      if (!video) return;
      if (prefersReducedMotion) {
        video.pause();
        return;
      }
      if (idx === activeIndex) {
        video.currentTime = 0;
        video.play().catch(() => {});
      }
    });
    transitioningRef.current = false;
  }, [activeIndex]);

  function handleTimeUpdate(idx: number, e: React.SyntheticEvent<HTMLVideoElement>) {
    if (idx !== activeIndex || transitioningRef.current) return;
    const video = e.currentTarget;
    if (video.duration && video.currentTime >= video.duration - 1.2) {
      transitioningRef.current = true;
      setActiveIndex((prev) => (prev + 1) % REEL_CLIPS.length);
    }
  }

  function handleEnded(idx: number) {
    if (idx !== activeIndex || transitioningRef.current) return;
    transitioningRef.current = true;
    setActiveIndex((prev) => (prev + 1) % REEL_CLIPS.length);
  }

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-72px)] flex-col justify-between overflow-hidden border-b border-border-dark bg-ink-deep text-dark-text"
    >
      {/* Seamless Continuous Background Reel */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {REEL_CLIPS.map((clip, idx) => {
          const isActive = idx === activeIndex;
          return (
            <video
              key={clip.id}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={clip.src}
              poster={clip.poster}
              autoPlay={idx === 0}
              muted
              playsInline
              preload={idx === 0 ? "auto" : "metadata"}
              onTimeUpdate={(e) => handleTimeUpdate(idx, e)}
              onEnded={() => handleEnded(idx)}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-[1400ms] ease-out motion-reduce:transition-none ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            />
          );
        })}

        {/* Directional Dark Scrim */}
        <div className="hero-scrim-x absolute inset-0" />
        <div className="hero-scrim-y absolute inset-0" />

        {/* Mouse-Following Spotlight + Blueprint Grid Layer */}
        <div
          ref={fxLayerRef}
          className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:hidden ${
            cursorActive ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="hero-cursor-glow absolute inset-0" />
          <div className="hero-cursor-grid absolute inset-0" />
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[2000px] flex-1 flex-col justify-center px-6 py-16 lg:px-10 lg:py-24">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl font-semibold leading-[1.3] text-dark-text sm:text-5xl lg:text-[60px]">
            کدگذاری تجهیزات <bdi>GIS</bdi> توانیر و مهندسی زیرساخت برق
          </h1>

          <p className="max-w-2xl text-[16px] leading-8 text-dark-secondary sm:text-[18px]">
            فرداد نیرو سامانه کدگذاری تجهیزات شبکه را مطابق دستورالعمل توانیر
            تولید می‌کند و طراحی، نظارت و اجرای نیروگاه‌های خورشیدی و پست‌های
            فوق‌توزیع را در سراسر ایران بر عهده دارد.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticLink
              href="#products"
              className="inline-flex h-12 items-center rounded-lg bg-dark-text px-6 text-[15px] font-medium text-ink transition-[background-color,transform] duration-200 ease-out hover:bg-surface active:scale-[0.98] motion-reduce:transition-none"
            >
              آشنایی با سامانه کدگذاری
            </MagneticLink>
            <a
              href="#contact"
              className="inline-flex h-12 items-center rounded-lg border border-border-dark-strong bg-ink-raised px-6 text-[15px] font-medium text-dark-text transition-[background-color,border-color,transform] duration-150 hover:bg-ink-hover active:scale-[0.98] motion-reduce:transition-none"
            >
              تماس با واحد فنی
            </a>
          </div>
        </div>
      </div>

      {/* Clean Bottom Metrics Strip */}
      <div className="relative z-10 border-t border-border-dark bg-ink-deep/80 backdrop-blur-md">
        <div className="mx-auto grid max-w-[2000px] grid-cols-2 divide-y divide-border-dark px-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0 sm:divide-x-reverse lg:px-10">
          {METRICS.map((m) => (
            <div key={m.label} className="py-5 pe-6 ps-0 sm:px-6 sm:first:ps-0">
              <div className="tabular-nums text-2xl font-semibold text-dark-text lg:text-[28px]">
                {m.value}
              </div>
              <div className="mt-1 text-[13px] text-dark-muted">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
