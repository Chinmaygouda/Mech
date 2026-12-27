import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Sparkles } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { EVENTS_DATA } from '../data/newPagesData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function EventsPage() {
  usePageMeta(ROUTE_META['/events']);

  return (
    <div>
      <PageHero
        title={EVENTS_DATA.heading}
        subtitle={EVENTS_DATA.intro}
        backgroundImage="/media/images/p4.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Events' }]}
      />

      <section className="border-b border-white/10 bg-[#151718] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-3">
            {EVENTS_DATA.tracks.map((track, idx) => (
              <article
                key={track.id}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#202325] p-5 shadow-[var(--ml-shadow-card)] transition-colors duration-200 hover:border-[#fcb80b]/60 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#fcb80b] text-[#111111]">
                      <Calendar className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs font-bold text-[#a1a1aa] tabular-nums">
                      Track 0{idx + 1}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-lg font-bold text-[#ffffff] sm:mt-5 sm:text-xl">
                    {track.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">{track.focus}</p>
                </div>

                <div className="mt-5 border-t border-white/10 pt-4 text-xs font-semibold text-[#fcb80b] sm:mt-6">
                  {track.statusNote}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-stretch justify-between gap-5 rounded-2xl border border-white/12 bg-[#202325] p-5 shadow-[var(--ml-shadow-card)] sm:mt-12 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <div className="flex min-w-0 items-start gap-3.5">
              <Sparkles className="mt-0.5 h-6 w-6 shrink-0 text-[#fcb80b]" aria-hidden="true" />
              <div className="min-w-0">
                <h2 className="font-display text-lg font-bold text-[#ffffff]">
                  Schedule &amp; Exhibition Calendar
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#a1a1aa]">
                  {EVENTS_DATA.scheduleHoldNote}
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-5 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#fcb900]"
            >
              <span>{EVENTS_DATA.ctaLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
