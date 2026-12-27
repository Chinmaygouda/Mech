import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Download, Mail, MessageSquare, Phone } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { SABO_PARTNER_DATA, WINSURE_PARTNER_DATA } from '../data/partnersData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function PartnerPage() {
  const { slug } = useParams<{ slug: string }>();
  const isSabo = slug === 'sabo';
  const isWinsure = slug === 'winsure';

  usePageMeta(
    isSabo
      ? ROUTE_META['/partners/sabo']
      : isWinsure
        ? ROUTE_META['/partners/winsure']
        : ROUTE_META['/partners'],
  );

  if (!isSabo && !isWinsure) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Partner Not Found</h1>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/partners/sabo"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-bold text-accent-ink"
          >
            SABO Madrid Machinery
          </Link>
          <Link
            to="/partners/winsure"
            className="rounded-lg border border-border-strong bg-surface px-4 py-2 text-sm font-bold text-ink"
          >
            Winsure Optical Sciences
          </Link>
        </div>
      </div>
    );
  }

  if (isSabo) {
    return (
      <div>
        <PageHero
          title={SABO_PARTNER_DATA.name}
          subtitle={SABO_PARTNER_DATA.location}
          backgroundImage="/media/images/sabo/s1.webp"
          breadcrumbs={[
            { label: 'Home', to: '/' },
            { label: 'Our Global Partners', to: '/partners' },
            { label: 'SABO' },
          ]}
        />

        <section className="bg-canvas py-11 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-5 rounded-2xl border border-border-strong bg-surface p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
              <div className="flex h-16 w-48 shrink-0 items-center justify-center rounded-xl border border-border bg-[#ffffff] p-2.5 sm:h-20 sm:w-56 sm:p-3">
                <img
                  src={SABO_PARTNER_DATA.logo}
                  alt={SABO_PARTNER_DATA.logoAlt}
                  className="max-h-12 w-auto object-contain sm:max-h-14"
                />
              </div>
              <p className="min-w-0 text-sm leading-relaxed text-ink-muted sm:text-base">
                {SABO_PARTNER_DATA.summary}
              </p>
            </div>

            {/* 4 SABO product cards */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {SABO_PARTNER_DATA.cards.map((card) => (
                <article
                  key={card.id}
                  className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--ml-shadow-card)] transition-colors duration-200 hover:border-accent"
                >
                  <div className="border-b border-border bg-[#191919]">
                    <SkeletonImage src={card.image} alt={card.imageAlt} aspectRatio="16/10" />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="font-display text-lg font-bold text-ink">{card.title}</h2>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {card.description}
                      </p>
                    </div>
                    <div className="mt-5">
                      <a
                        href={card.brochurePdf}
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-accent-ink transition-colors hover:bg-accent-hover sm:text-sm"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>{card.brochureLabel}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6 SABO capability groups */}
        <section className="border-y border-border bg-surface py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-black text-ink sm:text-3xl">
              SABO Technical Capabilities
            </h2>

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {SABO_PARTNER_DATA.capabilityGroups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-border-strong bg-canvas p-6"
                >
                  <div className="inline-flex rounded-md bg-[#fcb80b] px-3 py-1 font-display text-xs font-black tracking-wide text-[#111111]">
                    {group.title}
                  </div>

                  {group.subsections && (
                    <div className="mt-4 space-y-4">
                      {group.subsections.map((sub) => (
                        <div key={sub.title}>
                          <h3 className="font-display text-sm font-bold text-ink">{sub.title}</h3>
                          <ul className="mt-2 space-y-1.5 text-sm text-ink-muted">
                            {sub.items.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {group.items && (
                    <ul className="mt-4 space-y-1.5 text-sm text-ink-muted">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SABO Customers */}
        <section className="bg-canvas py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-ink">SABO Global Customers</h2>
            <div className="mt-6 overflow-hidden rounded-2xl border border-border-strong bg-[#ffffff] p-4 shadow-[var(--ml-shadow-card)]">
              <img
                src={SABO_PARTNER_DATA.customersImage}
                alt={SABO_PARTNER_DATA.customersImageAlt}
                loading="lazy"
                decoding="async"
                className="mx-auto max-h-[680px] w-auto object-contain"
              />
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Winsure page
  return (
    <div>
      <PageHero
        title={WINSURE_PARTNER_DATA.name}
        subtitle="High-speed flicker-free LED illumination and on-board power packs for crash and extreme-environment test labs."
        backgroundImage="/media/images/p5.webp"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Our Global Partners', to: '/partners' },
          { label: 'Winsure' },
        ]}
      />

      <section className="bg-canvas py-11 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 rounded-2xl border border-border-strong bg-surface p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <div className="flex h-16 w-48 shrink-0 items-center justify-center rounded-xl border border-border bg-[#ffffff] p-2.5 sm:h-20 sm:w-56 sm:p-3">
              <img
                src={WINSURE_PARTNER_DATA.logo}
                alt={WINSURE_PARTNER_DATA.logoAlt}
                className="max-h-12 w-auto object-contain sm:max-h-14"
              />
            </div>
            <p className="min-w-0 text-sm leading-relaxed text-ink-muted sm:text-base">
              {WINSURE_PARTNER_DATA.summary}
            </p>
          </div>

          {/* 8 Winsure lighting/power cards */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {WINSURE_PARTNER_DATA.cards.map((card) => (
              <article
                key={card.id}
                className="flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--ml-shadow-card)] transition-colors duration-200 hover:border-accent"
              >
                <div className="border-b border-border bg-[#ffffff] p-4">
                  <SkeletonImage
                    src={card.image}
                    alt={card.imageAlt}
                    aspectRatio="1/1"
                    objectFit="contain"
                    wrapperClassName="!bg-[#ffffff]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="text-[11px] font-bold text-accent-text uppercase">
                      {card.category}
                    </div>
                    <h2 className="mt-1 font-display text-lg font-bold text-ink">{card.model}</h2>
                    <dl className="mt-3 space-y-1.5 text-xs">
                      {card.specs.map((sp) => (
                        <div key={sp.label} className="border-b border-border/60 pb-1">
                          <dt className="font-semibold text-ink">{sp.label}</dt>
                          <dd className="text-ink-muted">{sp.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mt-5">
                    <a
                      href={card.brochurePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-accent-ink transition-colors hover:bg-accent-hover"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>{card.brochureLabel}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Winsure Customers + India Partner Contact */}
      <section className="border-t border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                {WINSURE_PARTNER_DATA.indiaContact.label}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted">
                {WINSURE_PARTNER_DATA.indiaContact.qrContactNote}
              </p>

              <div className="space-y-2.5 rounded-2xl border border-border-strong bg-canvas p-5 text-sm">
                <a
                  href={`mailto:${WINSURE_PARTNER_DATA.indiaContact.email}`}
                  className="flex min-h-[38px] items-center gap-2 font-semibold text-ink hover:text-accent-text"
                >
                  <Mail className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span>{WINSURE_PARTNER_DATA.indiaContact.email}</span>
                </a>
                <a
                  href={`tel:${WINSURE_PARTNER_DATA.indiaContact.phoneDisplay.replace(/\s+/g, '')}`}
                  className="flex min-h-[38px] items-center gap-2 font-semibold text-ink tabular-nums hover:text-accent-text"
                >
                  <Phone className="h-4 w-4 text-accent-text" aria-hidden="true" />
                  <span>{WINSURE_PARTNER_DATA.indiaContact.phoneDisplay}</span>
                </a>
                <div className="grid grid-cols-1 gap-2.5 pt-2 sm:flex sm:flex-wrap">
                  <a
                    href={WINSURE_PARTNER_DATA.indiaContact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-bold text-accent-ink hover:bg-accent-hover"
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp India Desk</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2 text-xs font-bold text-ink hover:border-accent"
                  >
                    <span>Request Lighting Quote</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-border-strong bg-[#ffffff] p-4 shadow-[var(--ml-shadow-card)]">
                <img
                  src={WINSURE_PARTNER_DATA.customersImage}
                  alt={WINSURE_PARTNER_DATA.customersImageAlt}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto max-h-[640px] w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

