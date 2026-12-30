import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, GraduationCap } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { TRAIN_WORKFORCE_DATA } from '../data/newPagesData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function TrainWorkforcePage() {
  usePageMeta(ROUTE_META['/train-your-workforce']);

  return (
    <div>
      <PageHero
        title={TRAIN_WORKFORCE_DATA.heading}
        subtitle={TRAIN_WORKFORCE_DATA.intro}
        backgroundImage="/media/images/service-2.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Train your Workforce' }]}
      />

      <section className="bg-canvas py-9 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {TRAIN_WORKFORCE_DATA.modules.map((mod, idx) => (
              <article
                key={mod.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-border-strong bg-surface p-5 shadow-[var(--ml-shadow-card)] transition-colors duration-200 hover:border-accent sm:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-md border border-border bg-canvas px-3 py-1 text-xs font-bold text-accent-text">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Module 0{idx + 1}</span>
                    </span>
                    <span className="text-xs font-medium text-ink-muted">{mod.audience}</span>
                  </div>

                  <h2 className="mt-4 font-display text-lg font-bold text-ink sm:text-xl">{mod.title}</h2>

                  <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                    {mod.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-border pt-2.5 sm:mt-6 sm:pt-4">
                  <Link
                    to={mod.relatedRoute}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-accent-text hover:underline"
                  >
                    <span>Explore matching equipment</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#fcb80b]/35 bg-[#191b1d] p-5 text-ink sm:mt-12 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0 space-y-3">
                <h2 className="font-display text-2xl font-black text-ink">
                  Training Delivery Formats
                </h2>
                <ul className="space-y-2 text-sm font-medium text-ink-secondary">
                  {TRAIN_WORKFORCE_DATA.deliveryFormat.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#fcb80b]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/contact"
                className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-6 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#fcb900]"
              >
                <span>{TRAIN_WORKFORCE_DATA.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

