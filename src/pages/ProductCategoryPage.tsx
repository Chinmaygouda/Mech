import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { getProductCategoryBySlug, PRODUCT_CATEGORIES } from '../data/productsData';
import { getProductCategoryMeta } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProductCategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const category = getProductCategoryBySlug(slug);
  usePageMeta(getProductCategoryMeta(slug));

  const introRef = useRef<HTMLParagraphElement | null>(null);
  const jumpNavRef = useRef<HTMLElement | null>(null);
  const [overviewExpanded, setOverviewExpanded] = useState(false);
  const [introTruncated, setIntroTruncated] = useState(false);
  const [canScrollJumpLeft, setCanScrollJumpLeft] = useState(false);
  const [canScrollJumpRight, setCanScrollJumpRight] = useState(false);

  const updateJumpScrollState = useCallback(() => {
    const nav = jumpNavRef.current;
    if (!nav) {
      setCanScrollJumpLeft(false);
      setCanScrollJumpRight(false);
      return;
    }
    const maxScroll = nav.scrollWidth - nav.clientWidth;
    if (maxScroll <= 2) {
      setCanScrollJumpLeft(false);
      setCanScrollJumpRight(false);
      return;
    }
    setCanScrollJumpLeft(nav.scrollLeft > 4);
    setCanScrollJumpRight(nav.scrollLeft < maxScroll - 4);
  }, []);

  useEffect(() => {
    setOverviewExpanded(false);
    if (jumpNavRef.current) {
      jumpNavRef.current.scrollTo({ left: 0 });
    }
  }, [slug]);

  useEffect(() => {
    if (overviewExpanded) return;
    const el = introRef.current;
    if (!el) return;
    const checkOverflow = () => {
      setIntroTruncated(el.scrollHeight > el.clientHeight + 2);
    };
    checkOverflow();
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(checkOverflow);
      observer.observe(el);
    }
    window.addEventListener('resize', checkOverflow);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [slug, category?.intro, overviewExpanded]);

  useEffect(() => {
    const nav = jumpNavRef.current;
    updateJumpScrollState();
    let observer: ResizeObserver | null = null;
    if (nav && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateJumpScrollState);
      observer.observe(nav);
    }
    window.addEventListener('resize', updateJumpScrollState);
    if (nav) {
      nav.addEventListener('scroll', updateJumpScrollState, { passive: true });
    }
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateJumpScrollState);
      if (nav) {
        nav.removeEventListener('scroll', updateJumpScrollState);
      }
    };
  }, [slug, category?.items.length, category?.ledLightsSection, updateJumpScrollState]);

  const scrollJumpNav = (direction: 'left' | 'right') => {
    const nav = jumpNavRef.current;
    if (!nav) return;
    const delta = direction === 'right' ? 220 : -220;
    nav.scrollBy({ left: delta, behavior: 'smooth' });
  };

  if (!category) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Product Category Not Found</h1>
        <p className="mt-3 text-ink-muted">
          Choose one of our four product categories below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {PRODUCT_CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              to={`/products/${cat.slug}`}
              className="inline-flex min-h-[44px] items-center rounded-lg bg-accent px-4 py-2 text-sm font-bold text-accent-ink hover:bg-accent-hover"
            >
              {cat.title}
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHero
        title={category.title}
        subtitle={category.summary}
        backgroundImage={category.heroImage}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: category.title },
        ]}
      />

      {/* Intro statement + horizontal scrollable quick-jump strip */}
      <section className="border-b border-border bg-canvas py-6 sm:py-12">
        <div className="mx-auto max-w-7xl space-y-4 px-4 sm:space-y-6 sm:px-6 lg:px-8">
          <div className="space-y-2">
            <p
              id="category-overview-text"
              ref={introRef}
              className={`max-w-4xl border-l-2 border-[#fcb80b] pl-4 text-sm leading-relaxed text-ink-secondary sm:pl-5 sm:text-lg ${
                overviewExpanded ? '' : 'line-clamp-3 sm:line-clamp-none'
              }`}
            >
              {category.intro}
            </p>
            {(introTruncated || overviewExpanded) && (
              <button
                type="button"
                onClick={() => setOverviewExpanded((prev) => !prev)}
                aria-expanded={overviewExpanded}
                aria-controls="category-overview-text"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-bold text-[#fcb80b] transition-colors hover:border-[#fcb80b] sm:hidden touch-manipulation"
              >
                <span>{overviewExpanded ? 'Show less' : 'Read full overview'}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${overviewExpanded ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>

          {(category.items.length > 1 || Boolean(category.ledLightsSection)) && (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 sm:hidden">
                <span className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  Jump to system
                </span>
                {(canScrollJumpLeft || canScrollJumpRight) && (
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => scrollJumpNav('left')}
                      disabled={!canScrollJumpLeft}
                      aria-label="Scroll system tabs left"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b] disabled:cursor-not-allowed disabled:opacity-40 touch-manipulation"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scrollJumpNav('right')}
                      disabled={!canScrollJumpRight}
                      aria-label="Scroll system tabs right"
                      className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border-strong bg-surface text-ink transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b] disabled:cursor-not-allowed disabled:opacity-40 touch-manipulation"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              <div className="relative">
                <nav
                  ref={jumpNavRef}
                  aria-label="Jump to system"
                  className="flex gap-2 overflow-x-auto pb-1 pr-6 [overscroll-behavior-x:contain] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible sm:pb-0 sm:pr-0"
                >
                  {category.items.map((item, idx) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-border-strong bg-surface px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b]"
                    >
                      <span className="font-mono text-xs font-bold text-[#fcb80b] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span className="whitespace-nowrap">{item.title}</span>
                    </a>
                  ))}
                  {category.ledLightsSection && (
                    <a
                      href="#high-speed-led-lights"
                      className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg border border-[#fcb80b]/45 bg-[#fcb80b]/10 px-3.5 py-2 text-xs font-bold text-[#fcb80b] transition-colors hover:bg-[#fcb80b] hover:text-[#111111]"
                    >
                      <span className="font-mono text-xs font-bold tabular-nums">
                        0{category.items.length + 1}
                      </span>
                      <span className="whitespace-nowrap">High-Speed LED Lights</span>
                    </a>
                  )}
                </nav>
                {canScrollJumpRight && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-canvas to-transparent sm:hidden"
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="border-b border-border bg-surface py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            className={`grid grid-cols-1 gap-6 ${
              category.items.length === 3
                ? 'md:grid-cols-2 xl:grid-cols-3'
                : 'md:grid-cols-2'
            }`}
          >
            {category.items.map((item, idx) => {
              const isPortrait = item.imageAspectRatio === '676/1200';
              return (
                <article
                  key={item.id}
                  id={item.id}
                  className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-canvas shadow-[var(--ml-shadow-card)] transition-colors hover:border-[#fcb80b]/60"
                >
                  <div>
                    <div className="relative overflow-hidden border-b border-border bg-[#191919]">
                      <SkeletonImage
                        src={item.image}
                        alt={item.imageAlt}
                        aspectRatio={isPortrait ? '4/3' : '16/10'}
                        objectFit={isPortrait ? 'contain' : 'cover'}
                        wrapperClassName="!bg-[#191919]"
                        className="transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 inline-flex items-center rounded-md border border-[#fcb80b]/45 bg-[#151718]/92 px-2.5 py-1 font-mono text-xs font-bold tracking-wider text-[#fcb80b] uppercase backdrop-blur-xs tabular-nums">
                        System 0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-4 p-5 sm:p-6">
                      <h2 className="font-display text-xl font-black tracking-tight text-ink sm:text-2xl">
                        {item.title}
                      </h2>

                      {item.paragraphs ? (
                        <div className="space-y-2.5">
                          {item.paragraphs.map((p) => (
                            <p
                              key={p}
                              className="text-sm leading-relaxed text-ink-muted"
                            >
                              {p}
                            </p>
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {item.description}
                        </p>
                      )}

                      {item.listItems && item.listItems.length > 0 && (
                        <div className="pt-1">
                          {item.listHeading && (
                            <h3 className="text-xs font-bold tracking-wider uppercase text-ink-secondary">
                              {item.listHeading}
                            </h3>
                          )}
                          <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {item.listItems.map((li) => (
                              <li
                                key={li}
                                className="flex items-start gap-2 rounded-lg border border-white/10 bg-[#202325] px-3 py-2 text-xs text-ink-secondary"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fcb80b]"
                                  aria-hidden="true"
                                />
                                <span className="leading-snug">{li}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {item.features && item.features.length > 0 && (
                        <div className="pt-1">
                          {item.featuresHeading && (
                            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-secondary">
                              {item.featuresHeading}
                            </h3>
                          )}
                          <ul className="mt-2 space-y-1.5 text-xs sm:text-sm">
                            {item.features.map((feat) => (
                              <li key={feat} className="flex items-start gap-2 text-ink-secondary">
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fcb80b]"
                                  aria-hidden="true"
                                />
                                <span className="leading-relaxed">{feat}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-white/10 bg-[#17191b] px-5 py-4 sm:px-6">
                    <div className="grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-2.5">
                      {item.brochurePdf && (
                        <a
                          href={item.brochurePdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-4 py-2 text-xs font-bold text-[#111111] transition-colors hover:bg-[#fcb900] sm:text-sm"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>{item.brochureLabel || 'Download Brochure'}</span>
                        </a>
                      )}

                      {item.projectSlug && (
                        <Link
                          to={`/projects/${item.projectSlug}`}
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-bold text-ink transition-colors hover:border-[#fcb80b] hover:text-[#fcb80b] sm:text-sm"
                        >
                          <span>Project brief</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      )}

                      <Link
                        to="/contact"
                        className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                          item.brochurePdf
                            ? 'border border-border-strong text-ink-muted hover:border-[#fcb80b] hover:text-ink'
                            : 'bg-[#fcb80b] text-[#111111] hover:bg-[#fcb900]'
                        }`}
                      >
                        <span>Request quote</span>
                        {!item.brochurePdf && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* High-Speed LED Lights Table (Responsive cards on mobile + full table on md+) */}
      {category.ledLightsSection && (
        <section id="high-speed-led-lights" className="bg-canvas py-12 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
              <div className="min-w-0 space-y-4 lg:col-span-7">
                <h2 className="font-display text-2xl font-black text-ink sm:text-3xl">
                  {category.ledLightsSection.title}
                </h2>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {category.ledLightsSection.intro}
                </p>
                <ul className="grid grid-cols-1 gap-2 pt-2 sm:grid-cols-2">
                  {category.ledLightsSection.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2 text-sm text-ink-secondary">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface">
                  <SkeletonImage
                    src={category.ledLightsSection.image}
                    alt={category.ledLightsSection.imageAlt}
                    aspectRatio="4/3"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--ml-shadow-card)] sm:mt-10">
              <div className="border-b border-border px-4 py-4 sm:px-6">
                <h3 className="font-display text-base font-bold text-ink sm:text-lg">
                  High-Speed LED Models &amp; Power Supplies (Winsure Optical Sciences)
                </h3>
              </div>

              {/* Mobile & Tablet Stacked Specification Cards (Zero horizontal table overflow below 1024px) */}
              <div className="divide-y divide-border lg:hidden">
                {category.ledLightsSection.models.map((row) => (
                  <div key={row.model} className="space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-ink">{row.model}</h4>
                      <a
                        href={row.brochurePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg bg-[#fcb80b] px-3 py-1.5 text-xs font-bold text-[#111111] hover:bg-[#fcb900]"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Brochure PDF</span>
                      </a>
                    </div>
                    <dl className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
                      <div>
                        <dt className="font-semibold text-accent-text uppercase">Power</dt>
                        <dd className="mt-0.5 text-ink-secondary tabular-nums">{row.power}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-accent-text uppercase">Luminous Flux</dt>
                        <dd className="mt-0.5 text-ink-secondary tabular-nums">{row.luminousFlux}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-accent-text uppercase">Temp Range</dt>
                        <dd className="mt-0.5 text-ink-secondary tabular-nums">{row.workingTemp}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-accent-text uppercase">IP Grade</dt>
                        <dd className="mt-0.5 text-ink-secondary">{row.protectionGrade}</dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="font-semibold text-accent-text uppercase">Notes</dt>
                        <dd className="mt-0.5 text-ink-muted">{row.notes}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </div>

              {/* Desktop Full Specification Table */}
              <div className="hidden overflow-x-auto lg:block">
                <table className="w-full min-w-[780px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-border bg-surface-elevated text-xs font-bold text-ink uppercase">
                      <th className="px-4 py-3">Model</th>
                      <th className="px-4 py-3">Power</th>
                      <th className="px-4 py-3">Luminous Flux</th>
                      <th className="px-4 py-3">Temp Range</th>
                      <th className="px-4 py-3">IP Grade</th>
                      <th className="px-4 py-3">Notes</th>
                      <th className="px-4 py-3 text-right">Brochure</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {category.ledLightsSection.models.map((row) => (
                      <tr key={row.model} className="hover:bg-surface-elevated/60">
                        <td className="px-4 py-3 font-bold text-ink">{row.model}</td>
                        <td className="px-4 py-3 text-ink-muted tabular-nums">{row.power}</td>
                        <td className="px-4 py-3 text-ink-muted tabular-nums">{row.luminousFlux}</td>
                        <td className="px-4 py-3 text-ink-muted tabular-nums">{row.workingTemp}</td>
                        <td className="px-4 py-3 text-ink-muted">{row.protectionGrade}</td>
                        <td className="px-4 py-3 text-ink-muted">{row.notes}</td>
                        <td className="px-4 py-3 text-right">
                          <a
                            href={row.brochurePdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="inline-flex min-h-[44px] items-center gap-1 rounded-md bg-accent px-3 py-1.5 text-xs font-bold text-accent-ink hover:bg-accent-hover"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>PDF</span>
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

