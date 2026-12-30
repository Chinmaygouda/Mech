import { Clock, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { ContactFormCard } from '../components/shared/ContactFormCard';
import { PageHero } from '../components/shared/PageHero';
import { CONTACT_DATA } from '../data/newPagesData';
import { ROUTE_META } from '../data/seoMeta';
import { SITE_CONFIG } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  usePageMeta(ROUTE_META['/contact']);

  return (
    <div>
      <PageHero
        title={CONTACT_DATA.heading}
        subtitle={CONTACT_DATA.subheading}
        backgroundImage="/media/images/slider-1.jpg"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <section id="form" className="bg-canvas py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="min-w-0 space-y-5 lg:col-span-5 lg:space-y-6">
              <div className="space-y-4 rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] sm:p-6">
                <h2 className="font-display text-xl font-bold text-ink">Pune Engineering Office</h2>
                <ul className="space-y-2.5 text-sm text-ink-muted sm:space-y-3">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                    <p className="text-ink">{SITE_CONFIG.contact.address}</p>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                    <div>
                      <p>{SITE_CONFIG.contact.hoursWeekday}</p>
                      <p>{SITE_CONFIG.contact.hoursWeekend}</p>
                    </div>
                  </li>
                  <li>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink hover:text-accent-text"
                    >
                      <Mail className="h-4 w-4 text-accent-text" aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink tabular-nums hover:text-accent-text"
                    >
                      <Phone className="h-4 w-4 text-accent-text" aria-hidden="true" />
                      <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={SITE_CONFIG.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink hover:text-accent-text"
                    >
                      <MessageSquare className="h-4 w-4 text-accent-text" aria-hidden="true" />
                      <span>WhatsApp {SITE_CONFIG.contact.phoneDisplay}</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--ml-shadow-card)]">
                <iframe
                  title="Mechanic Labs Pune Location Map"
                  src={SITE_CONFIG.contact.mapEmbedUrl}
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-[260px] w-full sm:h-[320px]"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <ContactFormCard
                heading={CONTACT_DATA.quickContactHeading}
                copy={CONTACT_DATA.quickContactCopy}
                fields={CONTACT_DATA.fields}
                submitLabel={CONTACT_DATA.submitLabel}
                whatsappLabel={CONTACT_DATA.whatsappLabel}
                whatsappHref={SITE_CONFIG.contact.whatsappHref}
                callLabel={CONTACT_DATA.callLabel}
                phoneHref={SITE_CONFIG.contact.phoneHref}
                email={SITE_CONFIG.contact.email}
                formActionUrl={CONTACT_DATA.formActionUrl}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
