import { useEffect, useState, type RefObject } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Animates a numeric count once when triggered (e.g. 10 -> "10+", 100 -> "100+").
 * Falls back immediately to the target display value when reduced motion is enabled.
 */
export function useCountUpValue(rawMetric: string, shouldStart: boolean): string {
  const numericMatch = /^(\d+)(\+?)$/.exec(rawMetric.trim());
  const targetNum = numericMatch ? Number(numericMatch[1]) : null;
  const suffix = numericMatch?.[2] ?? '';

  const [displayNum, setDisplayNum] = useState<number>(() =>
    targetNum === null || prefersReducedMotion() ? (targetNum ?? 0) : 0,
  );

  useEffect(() => {
    if (targetNum === null || !shouldStart) return;
    if (prefersReducedMotion()) {
      setDisplayNum(targetNum);
      return;
    }

    let rafId = 0;
    const duration = targetNum >= 50 ? 950 : 700;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayNum(Math.round(targetNum * eased));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [targetNum, shouldStart]);

  if (targetNum === null) return rawMetric;
  return `${displayNum}${suffix}`;
}

/**
 * Attaches GPU-friendly scroll reveal transitions (`[data-reveal]`, `[data-stagger]`)
 * strictly to elements starting below the viewport fold, leaving visible and
 * horizontally scrolled content unclipped.
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger]'));
    if (targets.length === 0) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      targets.forEach((el) => {
        el.classList.remove('ml-reveal-pending');
        el.classList.add('ml-reveal-in');
      });
      return;
    }

    const foldY = window.innerHeight * 0.94;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          el.classList.remove('ml-reveal-pending');
          el.classList.add('ml-reveal-in');
          observer.unobserve(el);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    targets.forEach((el) => {
      const idx = el.dataset.staggerIndex ? Number(el.dataset.staggerIndex) : 0;
      if (idx > 0) {
        el.style.setProperty('--ml-stagger-delay', `${Math.min(idx, 7) * 55}ms`);
      }

      const rect = el.getBoundingClientRect();
      if (rect.top <= foldY) {
        el.classList.remove('ml-reveal-pending');
        el.classList.add('ml-reveal-in');
      } else {
        el.classList.add('ml-reveal-pending');
        observer.observe(el);
      }
    });

    // Ensure elements jumped past (e.g. instant hash anchor scroll) never remain hidden
    const handleScrollRevealFallback = () => {
      const vh = window.innerHeight;
      for (const el of targets) {
        if (!el.classList.contains('ml-reveal-pending')) continue;
        if (el.getBoundingClientRect().top <= vh * 0.98) {
          el.classList.remove('ml-reveal-pending');
          el.classList.add('ml-reveal-in');
          observer.unobserve(el);
        }
      }
    };

    window.addEventListener('scroll', handleScrollRevealFallback, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollRevealFallback);
    };
  }, [containerRef]);
}
