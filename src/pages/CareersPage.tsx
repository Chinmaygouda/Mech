import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Clock, Mail, MapPin } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { CAREERS_DATA } from '../data/newPagesData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function CareersPage() {
  usePageMeta(ROUTE_META['/careers']);

  return (
    <div>
      <PageHero
        title={CAREERS_DATA.heading}
        subtitle={CAREERS_DATA.bannerCopy}
        backgroundImage="/media/images/slider-1.jpg"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Careers' }]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] sm:p-10">
            <div className="flex flex-wrap items-center gap-3.5 border-b border-border pb-5 sm:gap-4 sm:pb-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-ink sm:h-12 sm:w-12">
                <Briefcase className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 className="font-display text-xl font-black text-ink sm:text-2xl">
                  {CAREERS_DATA.roleTitle}
                </h2>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-ink-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                    {CAREERS_DATA.duration}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                    {CAREERS_DATA.location}
                  </span>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:mt-6 sm:text-base">
              {CAREERS_DATA.overview}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:mt-8 md:grid-cols-2 md:gap-8">
              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-ink">
                  What You Will Work On
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                  {CAREERS_DATA.learningAreas.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0">
                <h3 className="font-display text-base font-bold text-ink">Eligibility</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-ink-muted">
                  {CAREERS_DATA.eligibility.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 rounded-xl border border-border bg-canvas p-4 sm:mt-8 sm:p-5">
              <p className="text-sm text-ink-secondary">{CAREERS_DATA.howToApply}</p>
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <a
                  href={`mailto:${CAREERS_DATA.applyEmail}?subject=${encodeURIComponent(
                    'Application: 6-Month Mechanical Engineering Internship (Pune)',
                  )}`}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:bg-accent-hover"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span className="truncate">Email Resume to {CAREERS_DATA.applyEmail}</span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-5 py-2.5 text-sm font-bold text-ink hover:border-accent"
                >
                  <span>Apply via Contact Form</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

