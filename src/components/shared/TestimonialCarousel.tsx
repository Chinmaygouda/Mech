import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import type { TestimonialItem } from '../../types/site';
import { SkeletonImage } from '../ui/SkeletonImage';

export interface TestimonialCarouselProps {
  items: readonly TestimonialItem[];
  ariaLabel?: string;
  selectedId?: string | null;
  selectRequestKey?: number;
  onActiveChange?: (id: string) => void;
}

export function TestimonialCarousel({
  items,
  ariaLabel = 'Customer testimonials',
  selectedId,
  selectRequestKey = 0,
  onActiveChange,
}: TestimonialCarouselProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const scrollToSlide = useCallback(
    (index: number, announce = false) => {
      const track = trackRef.current;
      if (!track || items.length === 0) return;
      const clamped = ((index % items.length) + items.length) % items.length;
      const slideEl = track.children[clamped] as HTMLElement | undefined;
      if (!slideEl) return;

      track.scrollTo({
        left: slideEl.offsetLeft,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      setCurrentIndex(clamped);
      onActiveChange?.(items[clamped].id);
      if (announce) {
        setAnnouncement(`Slide ${clamped + 1} of ${items.length}: ${items[clamped].company}`);
      }
    },
    [items, prefersReducedMotion, onActiveChange],
  );

  // Sync smoothly when parent selects a client from the logo trust strip
  useEffect(() => {
    if (!selectedId || selectRequestKey === 0) return;
    const idx = items.findIndex((item) => item.id === selectedId);
    if (idx !== -1) {
      setAutoPaused(true);
      scrollToSlide(idx, true);
    }
  }, [selectedId, selectRequestKey, items, scrollToSlide]);

  // Sync current index when user manually scrolls or swipes track
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;

    const handleScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(() => {
        const slides = Array.from(track.children) as HTMLElement[];
        if (slides.length === 0) return;
        const center = track.scrollLeft + track.clientWidth / 2;
        let closestIdx = 0;
        let minDiff = Infinity;
        slides.forEach((slide, idx) => {
          const slideCenter = slide.offsetLeft + slide.clientWidth / 2;
          const diff = Math.abs(slideCenter - center);
          if (diff < minDiff) {
            minDiff = diff;
            closestIdx = idx;
          }
        });
        setCurrentIndex(closestIdx);
      });
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Optional gentle auto-advance with accessible pause control
  useEffect(() => {
    if (autoPaused || prefersReducedMotion || items.length < 2) return;
    const interval = window.setInterval(() => {
      scrollToSlide(currentIndex + 1, false);
    }, 7000);
    return () => window.clearInterval(interval);
  }, [autoPaused, prefersReducedMotion, items.length, currentIndex, scrollToSlide]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      className="relative"
      onMouseEnter={() => setAutoPaused(true)}
      onMouseLeave={() => setAutoPaused(false)}
    >
      {/* Controls bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToSlide(currentIndex - 1, true)}
            aria-label="Previous testimonial"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent-text touch-manipulation"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(currentIndex + 1, true)}
            aria-label="Next testimonial"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors hover:border-accent hover:text-accent-text touch-manipulation"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setAutoPaused((p) => !p)}
            aria-label={autoPaused ? 'Play testimonial rotation' : 'Pause testimonial rotation'}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3 text-xs font-semibold text-ink-muted transition-colors hover:border-accent hover:text-ink touch-manipulation"
          >
            {autoPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                <span>Resume</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                <span>Pause</span>
              </>
            )}
          </button>
        </div>

        <span className="text-xs font-semibold text-ink-muted tabular-nums">
          {currentIndex + 1} / {items.length}
        </span>
      </div>

      {/* Native scroll-snap track */}
      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Customer quote slides"
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [overscroll-behavior-x:contain] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, idx) => (
          <article
            key={item.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${idx + 1} of ${items.length}`}
            className="w-full shrink-0 snap-center rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] sm:p-7 lg:w-[calc(50%-0.5rem)] lg:snap-start"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-20 shrink-0 items-center justify-center rounded-xl border border-border bg-[#ffffff] p-1.5 sm:h-14 sm:w-24 sm:p-2">
                  <SkeletonImage
                    src={item.logo}
                    alt={item.logoAlt}
                    aspectRatio="auto"
                    objectFit="contain"
                    priority
                    wrapperClassName="!bg-transparent h-full w-full"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-base font-bold text-ink">{item.company}</h3>
                  <p className="text-xs font-medium text-ink-muted leading-snug">{item.segment}</p>
                </div>
              </div>
              <Quote className="h-5 w-5 shrink-0 text-accent sm:h-6 sm:w-6" aria-hidden="true" />
            </div>

            <blockquote className="mt-4 text-sm leading-relaxed text-ink-secondary sm:mt-5 sm:text-base">
              "{item.quote}"
            </blockquote>
          </article>
        ))}
      </div>

      <p className="sr-only" role="status" aria-live="polite">
        {announcement}
      </p>

      {/* Slide markers */}
      <nav aria-label="Choose a testimonial slide" className="mt-2 flex flex-wrap items-center justify-center gap-1 sm:mt-4 sm:gap-2">
        {items.map((item, idx) => {
          const active = idx === currentIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSlide(idx, true)}
              aria-current={active ? 'true' : undefined}
              aria-label={`View quote from ${item.company} (slide ${idx + 1} of ${items.length})`}
              className="flex min-h-[44px] min-w-[32px] items-center justify-center p-1 touch-manipulation sm:min-h-[36px] sm:min-w-[28px]"
            >
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? 'h-2.5 w-7 bg-accent ring-2 ring-accent/40'
                    : 'h-2.5 w-2.5 bg-border-strong hover:bg-ink-muted'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </section>
  );
}
