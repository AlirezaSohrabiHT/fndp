import {
  useEffect,
  useRef,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

interface MagneticLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  maxOffset?: number;
  proximity?: number;
}

export default function MagneticLink({
  children,
  className = "",
  maxOffset = 10,
  proximity = 90,
  ...props
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isAnimating = false;

    const tick = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;

      if (Math.abs(targetX - currentX) < 0.05 && Math.abs(targetY - currentY) < 0.05) {
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
        isAnimating = false;
        return;
      }

      el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    const startTick = () => {
      if (!isAnimating) {
        isAnimating = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleWindowMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;

      // Distance from cursor to the nearest edge of the button
      const clampedX = Math.max(rect.left, Math.min(e.clientX, rect.right));
      const clampedY = Math.max(rect.top, Math.min(e.clientY, rect.bottom));
      const edgeDist = Math.hypot(e.clientX - clampedX, e.clientY - clampedY);

      if (edgeDist <= proximity) {
        const pull = 1 - edgeDist / proximity;
        const dist = Math.hypot(dx, dy) || 1;
        // Smooth pull toward cursor, capped at maxOffset (10px)
        const strength = Math.min(1, dist / (rect.width * 0.5)) * pull;
        targetX = (dx / dist) * maxOffset * strength;
        targetY = (dy / dist) * maxOffset * strength;
      } else {
        targetX = 0;
        targetY = 0;
      }

      startTick();
    };

    const handleMouseLeaveDoc = () => {
      targetX = 0;
      targetY = 0;
      startTick();
    };

    window.addEventListener("mousemove", handleWindowMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeaveDoc);

    return () => {
      window.removeEventListener("mousemove", handleWindowMove);
      document.removeEventListener("mouseleave", handleMouseLeaveDoc);
      window.cancelAnimationFrame(rafId);
      el.style.transform = "";
    };
  }, [maxOffset, proximity]);

  return (
    <a ref={ref} className={className} {...props}>
      {children}
    </a>
  );
}
