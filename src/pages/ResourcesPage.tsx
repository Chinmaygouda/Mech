import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, Download, FileText } from 'lucide-react';
import { MobileSnapSlider } from '../components/shared/MobileSnapSlider';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { RESOURCES_DATA } from '../data/newPagesData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function ResourcesPage() {
  usePageMeta(ROUTE_META['/resources']);

  return (
    <div>
      <PageHero
        title={RESOURCES_DATA.heading}
        subtitle={RESOURCES_DATA.intro}
        backgroundImage="/media/images/service-1.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Blogs/Resources' }]}
      />

      {/* Company Profile Hold Banner */}
      <section className="border-b border-border bg-surface py-7 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-border-strong bg-canvas p-5 sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3.5">
              <FileText className="mt-0.5 h-6 w-6 shrink-0 text-accent-text" aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-ink">
                  Mechanic Labs Company Profile
                </h2>
                <p className="mt-1 text-sm text-ink-muted">
                  Request our company profile and capability presentation directly from our Pune engineering desk.
                </p>
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:bg-accent-hover"
            >
              <span>Request capability deck</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Engineering Guides / Articles */}
      <section className="bg-canvas py-9 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-black text-ink sm:text-3xl">
            Engineering Application Guides
          </h2>
          <div className="mt-5 sm:mt-8">
            <MobileSnapSlider
              ariaLabel="Engineering application guides"
              itemCount={RESOURCES_DATA.guides.length}
              desktopGridClassName="sm:grid-cols-1 sm:gap-6 md:grid-cols-2"
            >
              {RESOURCES_DATA.guides.map((guide) => (
                <article
                  key={guide.id}
                  className="flex w-[86%] min-w-0 shrink-0 snap-start flex-col justify-between rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] transition-colors hover:border-accent sm:w-auto sm:shrink sm:p-6"
                >
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-accent-text uppercase">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{guide.category}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-ink sm:text-xl">{guide.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{guide.summary}</p>
                    <ul className="mt-4 space-y-1.5 text-xs text-ink-secondary sm:text-sm">
                      {guide.keyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 border-t border-border pt-2.5 sm:mt-5 sm:pt-3">
                    <Link
                      to={guide.relatedRoute}
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-accent-text hover:underline"
                    >
                      <span>Explore related capability</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </MobileSnapSlider>
          </div>
        </div>
      </section>

      {/* Product Brochures Hub (All 9 local PDFs) */}
      <section id="brochures" className="border-y border-border bg-surface py-9 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-black text-ink sm:text-3xl">
            Product &amp; Partner Brochures
          </h2>
          <div className="mt-5 sm:mt-8">
            <MobileSnapSlider
              ariaLabel="Product and partner brochures"
              itemCount={RESOURCES_DATA.brochures.length}
              desktopGridClassName="sm:grid-cols-2 sm:gap-4 lg:grid-cols-3"
            >
              {RESOURCES_DATA.brochures.map((doc) => (
                <div
                  key={doc.id}
                  className="flex w-[82%] min-w-0 shrink-0 snap-start flex-col justify-between rounded-xl border border-border bg-canvas p-5 transition-colors hover:border-accent sm:w-auto sm:shrink"
                >
                  <div>
                    <div className="text-xs font-bold text-accent-text uppercase">{doc.partner}</div>
                    <h3 className="mt-1 font-display text-base font-bold text-ink">{doc.title}</h3>
                    {doc.fileSizeNote && (
                      <p className="mt-1 text-xs text-ink-muted">{doc.fileSizeNote}</p>
                    )}
                  </div>
                  <div className="mt-4">
                    <a
                      href={doc.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-accent-ink hover:bg-accent-hover sm:w-auto"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Download Brochure</span>
                    </a>
                  </div>
                </div>
              ))}
            </MobileSnapSlider>
          </div>
        </div>
      </section>

      {/* Equipment Demonstration Previews (Static overview without modal engine) */}
      <section id="videos" className="bg-canvas py-9 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-black text-ink sm:text-3xl">
            Equipment Demonstrations
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Contact our engineering desk to request walkthrough clips and live equipment demonstrations.
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
            {RESOURCES_DATA.videos.map((slot) => (
              <article
                key={slot.id}
                className="flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-border-strong bg-surface"
              >
                <div>
                  <div className="border-b border-border bg-[#191919]">
                    <SkeletonImage
                      src={slot.posterSrc}
                      alt={slot.title}
                      aspectRatio="16/10"
                      wrapperClassName="!bg-[#191919]"
                    />
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-display text-[13.5px] font-bold leading-snug text-ink sm:text-sm">{slot.title}</h3>
                    <p className="mt-1 text-xs text-ink-muted line-clamp-2">{slot.description}</p>
                  </div>
                </div>
                <div className="px-3 pb-3 sm:px-4 sm:pb-4">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] items-center gap-1 text-xs font-bold text-accent-text hover:underline"
                  >
                    <span>Request demo</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
