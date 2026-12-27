import { CheckCircle2, Compass, MapPin, ShieldCheck, Target } from 'lucide-react';
import { ContactFormCard } from '../components/shared/ContactFormCard';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { HOME_DATA } from '../data/homeData';
import { ABOUT_US_DATA } from '../data/newPagesData';
import { ROUTE_META } from '../data/seoMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export function AboutUsPage() {
  usePageMeta(ROUTE_META['/about-us']);

  return (
    <div>
      <PageHero
        title={ABOUT_US_DATA.heading}
        subtitle="ISO 9001:2015 certified and MSME registered engineering company in Pune delivering automotive testing rigs, fixtures and passive safety systems."
        backgroundImage="/media/images/slider-2.jpg"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      {/* Profile */}
      <section className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1 text-xs font-bold text-accent-text">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>ISO 9001:2015 Certified · MSME Govt. of India Registered</span>
              </div>
              <h2 className="font-display text-2xl font-black text-ink sm:text-3xl">
                Engineering That Understands Testing
              </h2>
              {ABOUT_US_DATA.paragraphs.map((p) => (
                <p key={p} className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {p}
                </p>
              ))}
              <p className="rounded-xl border border-[#fcb80b]/35 border-l-4 border-l-[#fcb80b] bg-surface px-5 py-4 text-sm font-bold text-ink">
                {ABOUT_US_DATA.collaborationPrompt}
              </p>
            </div>

            <div className="min-w-0 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-accent-text">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink">
                    {ABOUT_US_DATA.vision.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {ABOUT_US_DATA.vision.copy}
                </p>
              </div>

              <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:p-6">
                <div className="flex items-center gap-2.5 text-accent-text">
                  <Target className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-ink">
                    {ABOUT_US_DATA.mission.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {ABOUT_US_DATA.mission.copy}
                </p>
              </div>

              <div className="rounded-2xl border border-border-strong bg-surface p-5 sm:col-span-2 sm:p-6 lg:col-span-1">
                <h3 className="font-display text-lg font-bold text-ink">
                  {ABOUT_US_DATA.values.title}
                </h3>
                <ul className="mt-3 grid grid-cols-2 gap-2.5 text-sm font-semibold text-ink-secondary">
                  {ABOUT_US_DATA.values.items.map((val) => (
                    <li key={val} className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{val}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Facility */}
      <section className="border-y border-border bg-surface py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 overflow-hidden rounded-2xl border border-border-strong bg-canvas lg:col-span-5">
              <SkeletonImage
                src={HOME_DATA.teamAndFacility.image}
                alt={HOME_DATA.teamAndFacility.imageAlt}
                aspectRatio="4/3"
              />
            </div>
            <div className="min-w-0 space-y-3 lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-ink">
                {ABOUT_US_DATA.teamAndFacility.heading}
              </h2>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {ABOUT_US_DATA.teamAndFacility.summary}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map + Quick Contact Form */}
      <section id="form" className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-accent-text" aria-hidden="true" />
                <h2 className="font-display text-2xl font-bold text-ink">Pune Facility</h2>
              </div>
              <p className="text-sm text-ink-muted">{ABOUT_US_DATA.address}</p>
              <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--ml-shadow-card)]">
                <iframe
                  title={ABOUT_US_DATA.mapTitle}
                  src={ABOUT_US_DATA.mapEmbedUrl}
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[280px] w-full sm:h-[380px]"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ContactFormCard
                heading="Quick Contact"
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

