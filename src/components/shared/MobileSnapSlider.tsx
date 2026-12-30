import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface MobileSnapSliderProps {
  children: React.ReactNode;
  ariaLabel: string;
  itemCount: number;
  /** Desktop/sm+ className wrapping items when mobile slider ends, e.g. 'sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5' */
  desktopGridClassName: string;
  /** Optional mobile track extra className */
  mobileTrackClassName?: string;
}

/**
 * Responsive horizontal snap slider on mobile (< 640px) with accessible step buttons,
 * interactive progress dots, and live scroll-sync, expanding into a multi-column grid at sm+.
 */
export function MobileSnapSlider({
  children,
  ariaLabel,
  itemCount,
  desktopGridClassName,
  mobileTrackClassName = '',
}: MobileSnapSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const programmaticTargetRef = useRef<{ index: number; until: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const slideCount = Math.max(0, itemCount);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (activeIndex >= slideCount && slideCount > 0) {
      setActiveIndex(slideCount - 1);
    }
  }, [activeIndex, slideCount]);

  const scrollToSlide = useCallback(
    (targetIndex: number) => {
      const track = trackRef.current;
      if (!track) return;
      const slides = Array.from(track.children) as HTMLElement[];
      if (slides.length === 0) return;

      const clamped = Math.max(0, Math.min(targetIndex, slides.length - 1));
      const targetSlide = slides[clamped];
      const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
      const delta =
        targetSlide.getBoundingClientRect().left -
        track.getBoundingClientRect().left -
        padLeft;

      programmaticTargetRef.current = {
        index: clamped,
        until: performance.now() + (prefersReducedMotion ? 50 : 650),
      };

      track.scrollBy({
        left: delta,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setActiveIndex(clamped);
      setAnnouncement(`Slide ${clamped + 1} of ${slides.length}`);
    },
    [prefersReducedMotion],
  );

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;

    const clearProgrammaticLock = () => {
      programmaticTargetRef.current = null;
    };

    const syncActiveFromScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        if (track.scrollWidth <= track.clientWidth + 2) return;

        const slides = Array.from(track.children) as HTMLElement[];
        if (slides.length === 0) return;

        const lock = programmaticTargetRef.current;
        if (lock && performance.now() < lock.until) {
          setActiveIndex(lock.index);
          return;
        }
        programmaticTargetRef.current = null;

        const maxScroll = track.scrollWidth - track.clientWidth;
        if (maxScroll > 0 && track.scrollLeft >= maxScroll - 4) {
          setActiveIndex(slides.length - 1);
          return;
        }

        const trackRect = track.getBoundingClientRect();
        const padLeft = parseFloat(window.getComputedStyle(track).paddingLeft) || 0;
        const anchorX = trackRect.left + padLeft;

        let closestIdx = 0;
        let minDiff = Infinity;
        slides.forEach((slide, idx) => {
          const diff = Math.abs(slide.getBoundingClientRect().left - anchorX);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });

        setActiveIndex(closestIdx);
      });
    };

    track.addEventListener('scroll', syncActiveFromScroll, { passive: true });
    track.addEventListener('touchstart', clearProgrammaticLock, { passive: true });
    track.addEventListener('pointerdown', clearProgrammaticLock, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', syncActiveFromScroll);
      track.removeEventListener('touchstart', clearProgrammaticLock);
      track.removeEventListener('pointerdown', clearProgrammaticLock);
    };
  }, []);

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label={ariaLabel} className="relative">
      <div
        ref={trackRef}
        tabIndex={0}
        onKeyDown={handleTrackKeyDown}
        aria-label={`${ariaLabel} cards`}
        className={`-mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 [overscroll-behavior-x:contain] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:overflow-visible sm:px-0 sm:pb-0 ${desktopGridClassName} ${mobileTrackClassName}`.trim()}
      >
        {children}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      {slideCount > 1 && (
        <div className="flex items-center justify-between gap-2 pt-2.5 sm:hidden">
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label={`Previous slide in ${ariaLabel}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#181a1c] text-ink transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-ink touch-manipulation"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= slideCount - 1}
              aria-label={`Next slide in ${ariaLabel}`}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-white/15 bg-[#181a1c] text-ink transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-ink touch-manipulation"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="flex min-w-0 items-center justify-end gap-2">
            <div
              role="group"
              aria-label={`${ariaLabel} slide indicators`}
              className="flex flex-wrap items-center justify-end"
            >
              {Array.from({ length: slideCount }, (_, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1} of ${slideCount}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="inline-flex min-h-[44px] items-center justify-center px-1 touch-manipulation"
                  >
                    <span
                      aria-hidden="true"
                      className={`block h-2 rounded-full transition-all duration-200 ${
                        isActive ? 'w-5 bg-[#fcb80b]' : 'w-2 bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <span className="shrink-0 text-xs font-semibold text-ink-muted tabular-nums">
              {activeIndex + 1} / {slideCount}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
