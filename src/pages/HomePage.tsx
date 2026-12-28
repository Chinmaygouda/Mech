import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Cog,
  Compass,
  Cpu,
  Download,
  FileText,
  Film,
  Layers,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { HeroBanner } from '../components/hero/HeroBanner';
import { ContactFormCard } from '../components/shared/ContactFormCard';
import { TestimonialCarousel } from '../components/shared/TestimonialCarousel';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { HOME_DATA } from '../data/homeData';
import { ROUTE_META } from '../data/seoMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import { useCountUpValue, useScrollReveal } from '../hooks/useScrollReveal';

const PILLAR_ICONS = [Compass, Cog, Cpu] as const;
const METRIC_ICONS = [Clock, CheckCircle2, ShieldCheck, Building2] as const;
const SERVICE_ICONS = [Compass, Wrench, ClipboardCheck, Award] as const;
const SECTOR_ICONS = [Building2, Layers, ShieldCheck, Compass, Cog] as const;

function TelemetryValue({ metric, active }: { metric: string; active: boolean }) {
  const animated = useCountUpValue(metric, active);
  return <>{animated}</>;
}

export function HomePage() {
  usePageMeta(ROUTE_META['/']);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const metricsRef = useRef<HTMLElement | null>(null);
  const [metricsVisible, setMetricsVisible] = useState(false);
  const [showAllQuotes, setShowAllQuotes] = useState(true);
  const [selectedClientId, setSelectedClientId] = useState<string | null>('autoliv');
  const [clientSelectKey, setClientSelectKey] = useState(0);

  useScrollReveal(pageRef);

  useEffect(() => {
    const el = metricsRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setMetricsVisible(true);
      return;
    }

    if (el.getBoundingClientRect().top <= window.innerHeight * 0.96) {
      setMetricsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMetricsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const displayedTestimonials = showAllQuotes
    ? HOME_DATA.customers.allTestimonials
    : HOME_DATA.customers.featuredQuotes;

  return (
    <div ref={pageRef} className="overflow-x-clip">
      {/* 1. Top Banner */}
      <HeroBanner
        headline={HOME_DATA.hero.headline}
        subheading={HOME_DATA.hero.subheading}
        primaryCta={HOME_DATA.hero.primaryCta}
        secondaryCta={HOME_DATA.hero.secondaryCta}
      />

      {/* 2. Key Numbers Telemetry Deck */}
      <section
        ref={metricsRef}
        aria-label="Key company metrics"
        className="border-y border-white/10 bg-[#151718] py-4 sm:py-5"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-2.5 px-4 sm:gap-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {HOME_DATA.keyNumbers.map((item, idx) => {
            const Icon = METRIC_ICONS[idx] ?? Award;
            const isLongMetric = item.metric.length > 6;
            return (
              <article
                key={item.id}
                data-stagger
                data-stagger-index={idx}
                className="group relative flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#202325] p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#fcb80b]/60 hover:bg-[#24272a] sm:p-5"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#fcb80b] via-[#fcb80b]/45 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className="flex items-start justify-between gap-1.5 sm:gap-2.5">
                  <div
                    className={`flex min-h-[30px] items-center whitespace-nowrap font-display font-black tracking-tight text-[#fcb80b] tabular-nums leading-none sm:min-h-[36px] ${
                      isLongMetric
                        ? 'text-[14.5px] sm:text-xl lg:text-[18px] xl:text-[22px]'
                        : 'text-2xl sm:text-3xl xl:text-[34px]'
                    }`}
                  >
                    <TelemetryValue metric={item.metric} active={metricsVisible} />
                  </div>

                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#16181a] text-[#fcb80b] transition-all duration-300 group-hover:scale-110 group-hover:border-[#fcb80b]/50 group-hover:bg-[#fcb80b]/15 sm:h-9 sm:w-9">
                    <Icon className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  </span>
                </div>

                <div className="mt-2.5 border-t border-white/[0.08] pt-2.5 sm:mt-3 sm:pt-3">
                  <p className="text-xs font-bold leading-snug text-[#ffffff] sm:text-sm">{item.label}</p>
                  <p className="mt-1 hidden text-xs leading-relaxed text-[#a1a1aa] sm:block">{item.detail}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. About the Company + 3 Engineering Pillars */}
      <section aria-labelledby="home-about-heading" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div data-reveal className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-5">
              <h2
                id="home-about-heading"
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.about.heading}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-lg">
                {HOME_DATA.about.copy}
              </p>
              <div className="pt-1">
                <Link
                  to={HOME_DATA.about.cta.to}
                  className="group inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink transition-all duration-200 hover:bg-accent-hover active:scale-[0.98] sm:w-auto"
                >
                  <span>{HOME_DATA.about.cta.label}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
                {HOME_DATA.about.pillars.map((pillar, idx) => {
                  const Icon = PILLAR_ICONS[idx] ?? Cog;
                  const spanLast = idx === 2 ? 'col-span-2 sm:col-span-1' : '';
                  return (
                    <div
                      key={pillar.title}
                      data-stagger
                      data-stagger-index={idx}
                      className={`group min-w-0 rounded-2xl border border-border-strong bg-surface p-4 shadow-[var(--ml-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:p-5 ${spanLast}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-ink transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span className="font-mono text-xs font-bold text-ink-muted tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>
                      <h3 className="mt-3.5 font-display text-base font-bold text-ink sm:mt-4 sm:text-lg">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                        {pillar.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Products (Horizontal right-sliding row on mobile, 2x2 / 4-col grid on sm+) */}
      <section aria-labelledby="home-products-heading" className="bg-surface py-11 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="flex flex-col justify-between gap-2.5 border-b border-border pb-4 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
            <div>
              <h2
                id="home-products-heading"
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.products.heading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-ink-muted sm:mt-2 sm:text-base">
                {HOME_DATA.products.subheading}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 sm:block">
              <Link
                to="/products"
                className="group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-sm font-bold text-accent-text hover:underline sm:min-h-[44px]"
              >
                <span>Browse all product specs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-muted sm:hidden">
                <span>Slide</span>
                <ArrowRight className="ml-swipe-nudge h-3 w-3 text-[#fcb80b]" aria-hidden="true" />
              </span>
            </div>
          </div>

          <div data-reveal className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 [overscroll-behavior-x:contain] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 lg:gap-6">
            {HOME_DATA.products.cards.map((card) => (
              <article
                key={card.slug}
                className="group flex w-[78%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border-strong bg-canvas shadow-[var(--ml-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:w-auto sm:shrink"
              >
                <div className="relative overflow-hidden border-b border-border bg-[#191919]">
                  <SkeletonImage
                    src={card.image}
                    alt={card.imageAlt}
                    aspectRatio="4/3"
                    objectFit={card.slug === 'automated-test-rigs' ? 'contain' : 'cover'}
                    wrapperClassName="!bg-[#191919]"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-ink transition-colors group-hover:text-accent-text sm:text-lg">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                      {card.description}
                    </p>
                  </div>
                  <div className="mt-4 pt-1 sm:mt-5 sm:pt-2">
                    <Link
                      to={card.to}
                      className="inline-flex min-h-[42px] w-full items-center justify-between gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-bold text-accent-ink transition-all duration-200 hover:bg-accent-hover active:scale-[0.98] sm:min-h-[44px] sm:px-4 sm:text-sm"
                    >
                      <span className="truncate">{card.buttonLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Services (4 exact PDF cards) */}
      <section aria-labelledby="home-services-heading" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="flex flex-col justify-between gap-3 border-b border-border pb-5 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
            <div>
              <h2
                id="home-services-heading"
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.services.heading}
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-ink-muted sm:mt-2 sm:text-base">
                {HOME_DATA.services.subheading}
              </p>
            </div>
            <Link
              to="/services"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-1.5 self-start text-sm font-bold text-accent-text hover:underline sm:self-auto"
            >
              <span>View full service scope</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
            {HOME_DATA.services.cards.map((service, idx) => {
              const Icon = SERVICE_ICONS[idx] ?? Wrench;
              return (
                <Link
                  key={service.id}
                  to={service.to}
                  data-stagger
                  data-stagger-index={idx}
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-border-strong bg-surface p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-elevated text-accent-text transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-ink sm:h-11 sm:w-11">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-[11px] font-bold text-ink-muted tabular-nums sm:text-xs">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-[15px] font-bold leading-snug text-ink transition-colors group-hover:text-accent-text sm:mt-5 sm:text-lg">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                      {service.description}
                    </p>
                  </div>
                  <div className="mt-3.5 inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-accent-text sm:mt-5">
                    <span>Details</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Who We Serve */}
      <section aria-labelledby="home-serve-heading" className="border-y border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2
            id="home-serve-heading"
            data-reveal
            className="font-display text-2xl font-black tracking-tight text-ink sm:text-3xl"
          >
            {HOME_DATA.whoWeServe.heading}
          </h2>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {HOME_DATA.whoWeServe.sectors.map((sector, idx) => {
              const Icon = SECTOR_ICONS[idx] ?? Building2;
              const spanRemainder = idx === 4 ? 'col-span-2 md:col-span-3 lg:col-span-1' : '';
              return (
                <div
                  key={sector.id}
                  data-stagger
                  data-stagger-index={idx}
                  className={`group min-w-0 rounded-xl border border-border bg-canvas p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent sm:p-5 ${spanRemainder}`}
                >
                  <Icon className="h-5 w-5 text-accent-text transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  <h3 className="mt-2.5 font-display text-sm font-bold text-ink sm:mt-3">{sector.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:mt-1.5">{sector.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Standards (Compact 4x2 regulation matrix on mobile, split deck on desktop) */}
      <section
        aria-labelledby="home-standards-heading"
        className="bg-showcase py-10 text-showcase-ink sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-8 lg:grid-cols-12 lg:items-center">
            <div data-reveal className="min-w-0 space-y-2.5 sm:space-y-4 lg:col-span-6">
              <h2
                id="home-standards-heading"
                className="font-display text-xl font-black tracking-tight text-[#ffffff] sm:text-4xl"
              >
                {HOME_DATA.standards.heading}
              </h2>
              <p className="text-[13.5px] leading-relaxed text-[#f4f4f4]/85 sm:text-base">
                {HOME_DATA.standards.copy}
              </p>
              <div className="hidden pt-2 sm:block">
                <Link
                  to="/partners/sabo"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-5 py-2.5 text-sm font-bold text-[#111111] transition-all duration-200 hover:bg-[#fcb900] active:scale-[0.98]"
                >
                  <span>Explore SABO compliance systems</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="min-w-0 rounded-xl border border-white/10 bg-[#111315]/70 p-2.5 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0 lg:col-span-6">
              <div className="mb-2 flex items-center justify-between px-0.5 text-[10.5px] font-semibold tracking-wider text-[#a1a1aa] uppercase sm:hidden">
                <span>Supported Test Standards</span>
                <span className="text-[#fcb80b]">8 Frameworks</span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
                {HOME_DATA.standards.regulations.map((reg, idx) => (
                  <div
                    key={reg}
                    data-stagger
                    data-stagger-index={idx}
                    className="flex min-h-[40px] items-center justify-center rounded-lg border border-white/15 bg-showcase-surface px-1 py-1.5 text-center font-display text-[11px] font-black tracking-wide text-[#fcb80b] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#fcb80b]/70 hover:bg-[#2a2d30] sm:min-h-[72px] sm:rounded-xl sm:px-4 sm:py-3 sm:text-base"
                  >
                    {reg}
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:hidden">
              <Link
                to="/partners/sabo"
                className="group inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-4 py-2 text-xs font-bold text-[#111111] transition-all duration-200 hover:bg-[#fcb900] active:scale-[0.98]"
              >
                <span>Explore SABO compliance systems</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. How We Work (Static 6-step engineering lifecycle) */}
      <section aria-labelledby="home-process-heading" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="max-w-2xl">
            <h2
              id="home-process-heading"
              className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
            >
              {HOME_DATA.howWeWork.heading}
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              Six structured steps from initial component CAD intake through commissioning and ongoing service.
            </p>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4 lg:grid-cols-3">
            {HOME_DATA.howWeWork.steps.map((step, idx) => (
              <div
                key={step.step}
                data-stagger
                data-stagger-index={idx}
                className="group relative flex min-w-0 flex-col items-start rounded-2xl border border-border-strong border-t-2 border-t-[#fcb80b]/45 bg-surface p-3.5 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:border-t-[#fcb80b] sm:p-6"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent font-display text-xs font-black text-accent-ink tabular-nums transition-transform duration-300 group-hover:scale-110 sm:h-9 sm:w-9 sm:text-sm">
                    0{step.step}
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-ink-muted tabular-nums sm:text-xs">
                    {step.step} / 6
                  </span>
                </div>
                <h3 className="mt-3 font-display text-[15px] font-bold leading-snug text-ink sm:mt-4 sm:text-lg">{step.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:mt-1.5 sm:text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Projects ("Our work": Horizontal sliding rows on mobile, grids on tablet & desktop) */}
      <section aria-labelledby="home-projects-heading" className="border-y border-border bg-surface py-11 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end sm:gap-4">
            <div className="max-w-3xl">
              <h2
                id="home-projects-heading"
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.projects.heading}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted sm:mt-2 sm:text-base">
                {HOME_DATA.projects.subheading}
              </p>
            </div>
            <span className="inline-flex items-center gap-1 self-end text-[11px] font-semibold text-ink-muted sm:hidden">
              <span>Slide projects</span>
              <ArrowRight className="ml-swipe-nudge h-3 w-3 text-[#fcb80b]" aria-hidden="true" />
            </span>
          </div>

          {/* 3 PDF Problem -> Solution -> Result cards (horizontal slide on mobile, 3-col grid on lg+) */}
          <div data-reveal className="-mx-4 mt-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2 [overscroll-behavior-x:contain] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-6">
            {HOME_DATA.projects.featuredCases.map((cs) => (
              <article
                key={cs.id}
                className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border-strong bg-canvas shadow-[var(--ml-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:w-auto sm:shrink"
              >
                <div className="relative overflow-hidden border-b border-border bg-[#191919]">
                  <SkeletonImage
                    src={cs.image}
                    alt={cs.imageAlt}
                    aspectRatio="16/9"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-md bg-[#222222]/92 px-2.5 py-1 text-[11px] font-semibold text-[#fcb80b] backdrop-blur-xs">
                    {cs.categoryLabel}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
                  <div className="space-y-2.5 sm:space-y-3">
                    <h3 className="font-display text-base font-bold leading-snug text-ink sm:text-lg">{cs.title}</h3>
                    <dl className="divide-y divide-border/70 text-xs leading-relaxed sm:text-sm">
                      <div className="pb-2 sm:pb-2.5">
                        <dt className="font-bold text-accent-text uppercase">Problem</dt>
                        <dd className="mt-0.5 text-ink-muted">{cs.problem}</dd>
                      </div>
                      <div className="py-2 sm:py-2.5">
                        <dt className="font-bold text-accent-text uppercase">Solution</dt>
                        <dd className="mt-0.5 text-ink-muted">{cs.solution}</dd>
                      </div>
                      <div className="pt-2 sm:pt-2.5">
                        <dt className="font-bold text-accent-text uppercase">Result</dt>
                        <dd className="mt-0.5 text-ink-muted">{cs.result}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="mt-3.5 border-t border-border pt-3 sm:mt-5 sm:pt-4">
                    <Link
                      to={cs.relatedProductTo}
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold text-accent-text hover:underline sm:min-h-[42px] sm:text-sm"
                    >
                      <span>View matching product line</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* 8 Existing Project Showcases (Horizontal sliding row on mobile, 2/4-col grid on sm+) */}
          <div className="mt-9 border-t border-border pt-7 sm:mt-14 sm:pt-10">
            <div data-reveal className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center sm:gap-4">
              <h3 className="font-display text-lg font-bold text-ink sm:text-2xl">
                Delivered Equipment &amp; Project Showcases
              </h3>
              <div className="flex items-center justify-between gap-3 sm:block">
                <Link
                  to="/products"
                  className="group inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-accent-text hover:underline sm:text-sm"
                >
                  <span>Explore all categories</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-muted sm:hidden">
                  <span>Slide</span>
                  <ArrowRight className="ml-swipe-nudge h-3 w-3 text-[#fcb80b]" aria-hidden="true" />
                </span>
              </div>
            </div>

            <div data-reveal className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 [overscroll-behavior-x:contain] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {HOME_DATA.projects.showcaseProjects.map((proj) => (
                <article
                  key={proj.slug}
                  className="group flex w-[68%] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-border bg-canvas transition-all duration-300 hover:-translate-y-0.5 hover:border-accent sm:w-auto sm:shrink"
                >
                  <div className="overflow-hidden border-b border-border bg-[#191919]">
                    <SkeletonImage
                      src={proj.image}
                      alt={proj.imageAlt}
                      aspectRatio="4/3"
                      objectFit={proj.slug === 'durability-and-endurance-fixtures' ? 'contain' : 'cover'}
                      wrapperClassName="!bg-[#191919]"
                      className="transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-between p-3.5 sm:p-4">
                    <div>
                      <span className="block truncate text-[10.5px] font-semibold text-accent-text sm:text-[11px]">
                        {proj.categoryLabel}
                      </span>
                      <h4 className="mt-0.5 font-display text-sm font-bold leading-snug text-ink sm:mt-1 sm:text-base">
                        {proj.title}
                      </h4>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink-muted sm:mt-1.5 sm:line-clamp-3">
                        {proj.shortDescription}
                      </p>
                    </div>
                    <div className="mt-2.5 sm:mt-3">
                      <Link
                        to={`/projects/${proj.slug}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-bold text-accent-text hover:underline"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Why Mechanic Labs */}
      <section aria-labelledby="home-why-heading" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-6">
              <h2
                id="home-why-heading"
                data-reveal
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.whyMechanicLabs.heading}
              </h2>
              <p data-reveal className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {HOME_DATA.whyMechanicLabs.intro}
              </p>
              <ul className="space-y-2.5 pt-1 sm:space-y-3 sm:pt-2">
                {HOME_DATA.whyMechanicLabs.items.map((item, idx) => (
                  <li
                    key={item.id}
                    data-stagger
                    data-stagger-index={idx}
                    className="group flex items-start gap-3 rounded-xl border border-border bg-surface p-3.5 transition-all duration-200 hover:translate-x-1 hover:border-accent sm:p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent-text transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <div className="min-w-0 text-sm">
                      <span className="font-bold text-ink">{item.title}: </span>
                      <span className="text-ink-muted">{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface p-3 shadow-[var(--ml-shadow-card)] sm:p-4">
                <SkeletonImage
                  src={HOME_DATA.whyMechanicLabs.image}
                  alt={HOME_DATA.whyMechanicLabs.imageAlt}
                  aspectRatio="4/3"
                  objectFit="contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Global Partners */}
      <section
        aria-labelledby="home-partners-heading"
        className="border-y border-white/10 bg-[#191b1d] py-12 text-ink sm:py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="max-w-2xl">
            <span className="inline-block text-xs font-bold tracking-widest uppercase text-[#fcb80b]">
              Authorized Technology Partners
            </span>
            <h2
              id="home-partners-heading"
              className="mt-2 font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
            >
              {HOME_DATA.globalPartners.heading}
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              {HOME_DATA.globalPartners.subheading}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 md:grid-cols-2 md:gap-6">
            {HOME_DATA.globalPartners.partners.map((partner, idx) => (
              <Link
                key={partner.slug}
                to={partner.to}
                data-stagger
                data-stagger-index={idx}
                className="group flex min-w-0 flex-col justify-between gap-5 rounded-2xl border border-border-strong bg-canvas p-5 text-ink shadow-[var(--ml-shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex h-16 items-center justify-start rounded-xl border border-black/10 bg-[#f4f5f7] px-4 py-2 sm:h-20">
                    <img
                      src={partner.logo}
                      alt={partner.logoAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-12 w-auto max-w-[220px] object-contain transition-transform duration-300 group-hover:scale-105 sm:max-h-14 sm:max-w-[260px]"
                    />
                  </div>
                  <h3 className="font-display text-xl font-bold text-ink">{partner.name}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{partner.summary}</p>
                </div>
                <span className="inline-flex min-h-[38px] items-center gap-1.5 text-sm font-bold text-[#fcb80b] underline decoration-[#fcb80b]/45 decoration-2 underline-offset-4 group-hover:decoration-[#fcb80b]">
                  <span>View partner equipment &amp; brochures</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Customers (Verbatim quotes carousel + interactive 6-logo trust strip) */}
      <section aria-labelledby="home-customers-heading" className="bg-surface py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="flex flex-col justify-between gap-4 pb-6 sm:flex-row sm:items-end">
            <div>
              <h2
                id="home-customers-heading"
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.customers.heading}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted sm:mt-2">
                What our clients say across automotive OEMs, Tier 1 suppliers, testing centres and industrial partners.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowAllQuotes((prev) => !prev)}
              className="inline-flex min-h-[44px] w-full shrink-0 items-center justify-center rounded-lg border border-border-strong bg-canvas px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-accent sm:w-auto"
            >
              {showAllQuotes
                ? 'Show 3 featured quotes'
                : `Show all ${HOME_DATA.customers.allTestimonials.length} testimonials`}
            </button>
          </div>

          <TestimonialCarousel
            items={displayedTestimonials}
            ariaLabel="Mechanic Labs customer testimonials"
            selectedId={selectedClientId}
            selectRequestKey={clientSelectKey}
            onActiveChange={(id) => setSelectedClientId(id)}
          />

          {/* Interactive 6-Logo Trust Strip: click any client logo to jump to its quote */}
          <div data-reveal className="mt-9 border-t border-border pt-7 sm:mt-12 sm:pt-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
                Trusted by Automotive Safety &amp; Component Validation Teams
              </p>
              <span className="text-[11px] font-medium text-accent-text">
                Select a client logo to jump to their quote
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
              {HOME_DATA.customers.logoStrip.map((logo) => {
                const isSelected = selectedClientId === logo.id;
                return (
                  <button
                    key={logo.id}
                    type="button"
                    onClick={() => {
                      if (!showAllQuotes && !HOME_DATA.customers.featuredQuotes.some((q) => q.id === logo.id)) {
                        setShowAllQuotes(true);
                      }
                      setSelectedClientId(logo.id);
                      setClientSelectKey((k) => k + 1);
                    }}
                    aria-pressed={isSelected}
                    aria-label={`View quote from ${logo.name}`}
                    className={`flex h-16 items-center justify-center rounded-xl border bg-[#ffffff] p-2.5 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:h-20 sm:p-3 ${
                      isSelected
                        ? 'border-2 border-[#fcb80b] ring-2 ring-[#fcb80b]/35'
                        : 'border-border hover:border-[#fcb80b]/60'
                    }`}
                  >
                    <img
                      src={logo.logo}
                      alt={logo.logoAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-10 w-auto max-w-full object-contain sm:max-h-12"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 13. Team and Facility */}
      <section aria-labelledby="home-team-heading" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div data-reveal className="min-w-0 overflow-hidden rounded-2xl border border-border-strong bg-surface lg:col-span-5">
              <SkeletonImage
                src={HOME_DATA.teamAndFacility.image}
                alt={HOME_DATA.teamAndFacility.imageAlt}
                aspectRatio="4/3"
              />
            </div>

            <div className="min-w-0 space-y-4 sm:space-y-5 lg:col-span-7">
              <h2
                id="home-team-heading"
                data-reveal
                className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
              >
                {HOME_DATA.teamAndFacility.heading}
              </h2>
              <p data-reveal className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {HOME_DATA.teamAndFacility.summary}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {HOME_DATA.teamAndFacility.highlights.map((h, idx) => (
                  <div
                    key={h.title}
                    data-stagger
                    data-stagger-index={idx}
                    className="min-w-0 rounded-xl border border-border bg-surface p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent"
                  >
                    <h3 className="font-display text-sm font-bold text-ink">{h.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{h.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. Resources */}
      <section aria-labelledby="home-resources-heading" className="border-y border-border bg-surface py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-reveal className="max-w-2xl">
            <h2
              id="home-resources-heading"
              className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
            >
              {HOME_DATA.resources.heading}
            </h2>
            <p className="mt-2 text-sm text-ink-muted sm:text-base">
              {HOME_DATA.resources.subheading}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-5 md:grid-cols-3">
            {HOME_DATA.resources.actions.map((action, idx) => {
              const Icon =
                action.kind === 'profile'
                  ? FileText
                  : action.kind === 'brochures'
                    ? Download
                    : Film;

              if (action.kind === 'videos') {
                return (
                  <div
                    key={action.id}
                    data-stagger
                    data-stagger-index={idx}
                    className="group flex min-w-0 flex-col justify-between rounded-2xl border border-border-strong bg-canvas p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:p-6"
                  >
                    <div>
                      <Icon className="h-6 w-6 text-accent-text transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-bold text-ink sm:mt-4">
                        {action.label}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:mt-2">
                        {action.description}
                      </p>
                    </div>
                    <div className="mt-4 sm:mt-5">
                      <Link
                        to="/resources#videos"
                        className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent-text sm:w-auto"
                      >
                        <span>Explore equipment previews</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={action.id}
                  data-stagger
                  data-stagger-index={idx}
                  className="group flex min-w-0 flex-col justify-between rounded-2xl border border-border-strong bg-canvas p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent sm:p-6"
                >
                  <div>
                    <Icon className="h-6 w-6 text-accent-text transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-lg font-bold text-ink sm:mt-4">{action.label}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:mt-2">
                      {action.description}
                    </p>
                  </div>
                  <div className="mt-4 sm:mt-5">
                    <Link
                      to={action.to || '/resources'}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-accent hover:text-accent-text sm:w-auto"
                    >
                      <span>{action.label}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 15. Careers */}
      <section aria-labelledby="home-careers-heading" className="border-y border-white/10 bg-[#191b1d] py-10 text-ink sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-reveal
            className="flex flex-col items-stretch justify-between gap-5 rounded-2xl border border-[#fcb80b]/30 bg-gradient-to-r from-[#222528] to-[#1b1d1f] p-5 transition-colors hover:border-[#fcb80b]/55 sm:flex-row sm:items-center sm:gap-6 sm:p-8"
          >
            <div className="flex items-start gap-3.5 sm:gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#fcb80b]/35 bg-[#fcb80b]/12 text-[#fcb80b] sm:h-12 sm:w-12">
                <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 id="home-careers-heading" className="font-display text-xl font-black text-ink sm:text-2xl">
                  {HOME_DATA.careers.heading}
                </h2>
                <p className="mt-1 text-sm font-medium text-ink-muted sm:text-base">{HOME_DATA.careers.copy}</p>
              </div>
            </div>

            <Link
              to={HOME_DATA.careers.to}
              className="group inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-6 py-3 text-sm font-bold text-[#111111] transition-all duration-200 hover:bg-[#fcb900] active:scale-[0.98]"
            >
              <span>{HOME_DATA.careers.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 16. Contact ("Have a component to test?") */}
      <section id="contact" aria-labelledby="home-contact-section-heading" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div data-reveal className="min-w-0 space-y-5 lg:col-span-5">
              <div>
                <h2
                  id="home-contact-section-heading"
                  className="font-display text-2xl font-black tracking-tight text-ink sm:text-4xl"
                >
                  Engineering Desk in Pune
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:mt-3 sm:text-base">
                  Share your part CAD, mating fixture envelope or test standard to receive a custom rig or fixture proposal.
                </p>
              </div>

              <div className="space-y-3 rounded-2xl border border-border-strong bg-surface p-5 text-sm sm:p-6">
                <div>
                  <div className="text-xs font-bold text-accent-text uppercase">Facility Address</div>
                  <p className="mt-1 text-ink">{SITE_CONFIG.contact.address}</p>
                </div>
                <div>
                  <div className="text-xs font-bold text-accent-text uppercase">Working Hours</div>
                  <p className="mt-1 text-ink-muted">{SITE_CONFIG.contact.hoursWeekday}</p>
                  <p className="text-ink-muted">{SITE_CONFIG.contact.hoursWeekend}</p>
                </div>
                <div>
                  <div className="text-xs font-bold text-accent-text uppercase">Direct Contact</div>
                  <p className="mt-1">
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="inline-flex min-h-[36px] items-center font-semibold text-ink hover:text-accent-text"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </p>
                  <p>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex min-h-[36px] items-center font-semibold text-ink tabular-nums hover:text-accent-text"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ContactFormCard
                heading={HOME_DATA.contact.heading}
                copy={HOME_DATA.contact.copy}
                fields={HOME_DATA.contact.fields}
                submitLabel={HOME_DATA.contact.submitLabel}
                whatsappLabel={HOME_DATA.contact.whatsappLabel}
                whatsappHref={SITE_CONFIG.contact.whatsappHref}
                callLabel={HOME_DATA.contact.callLabel}
                phoneHref={SITE_CONFIG.contact.phoneHref}
                email={SITE_CONFIG.contact.email}
                formActionUrl={SITE_CONFIG.formActionUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

