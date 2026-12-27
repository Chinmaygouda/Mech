import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SABO_PARTNER_DATA, WINSURE_PARTNER_DATA } from '../data/partnersData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function PartnersOverviewPage() {
  usePageMeta(ROUTE_META['/partners']);

  const partners = [
    {
      slug: SABO_PARTNER_DATA.slug,
      name: SABO_PARTNER_DATA.name,
      origin: SABO_PARTNER_DATA.location,
      summary: SABO_PARTNER_DATA.summary,
      logo: SABO_PARTNER_DATA.logo,
      logoAlt: SABO_PARTNER_DATA.logoAlt,
      highlights: SABO_PARTNER_DATA.cards.map((c) => c.title),
    },
    {
      slug: WINSURE_PARTNER_DATA.slug,
      name: WINSURE_PARTNER_DATA.name,
      origin: 'High-Speed Optical Lighting Systems',
      summary: WINSURE_PARTNER_DATA.summary,
      logo: WINSURE_PARTNER_DATA.logo,
      logoAlt: WINSURE_PARTNER_DATA.logoAlt,
      highlights: WINSURE_PARTNER_DATA.cards.slice(0, 4).map((c) => c.model),
    },
  ];

  return (
    <div>
      <PageHero
        title="Our Global Partners"
        subtitle="Mechanic Labs collaborates with specialist passive safety and high-speed illumination manufacturers to bring current global test lab technology to India."
        backgroundImage="/media/images/p1.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Our Global Partners' }]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {partners.map((partner) => (
              <article
                key={partner.slug}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] transition-colors duration-200 hover:border-accent sm:p-8"
              >
                <div className="space-y-4">
                  <div className="flex h-16 items-center justify-start rounded-xl border border-border bg-[#ffffff] px-4 py-2.5 sm:h-20 sm:px-5 sm:py-3">
                    <img
                      src={partner.logo}
                      alt={partner.logoAlt}
                      loading="lazy"
                      decoding="async"
                      className="max-h-12 w-auto max-w-[220px] object-contain sm:max-h-14 sm:max-w-[260px]"
                    />
                  </div>
                  <div className="text-xs font-bold text-accent-text uppercase">{partner.origin}</div>
                  <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{partner.name}</h2>
                  <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                    {partner.summary}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {partner.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-semibold text-ink-secondary"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-2 sm:mt-7">
                  <Link
                    to={`/partners/${partner.slug}`}
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink transition-colors hover:bg-accent-hover sm:w-auto"
                  >
                    <span>Explore {partner.name} Catalog</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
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

