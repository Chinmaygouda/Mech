import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Compass,
  FlaskConical,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { ROUTE_META } from '../data/seoMeta';
import { SERVICES_DATA } from '../data/servicesData';
import { usePageMeta } from '../hooks/usePageMeta';

const SERVICE_ICONS: Record<string, typeof Compass> = {
  'cad-design': Compass,
  'annual-maintenance': Wrench,
  'installation-commissioning': FlaskConical,
  'technical-consultation': ClipboardCheck,
};

const SERVICE_CTA_LABELS: Record<string, string> = {
  'cad-design': 'Discuss CAD & drafting scope',
  'annual-maintenance': 'Request an AMC schedule',
  'installation-commissioning': 'Plan your test lab setup',
  'technical-consultation': 'Book technical consultation',
};

interface ScopeToggleButtonProps {
  expanded: boolean;
  controlsId: string;
  closedLabel: string;
  openLabel: string;
  surfaceClassName?: string;
  onToggle: () => void;
}

/** Mobile-only accordion trigger keeping full scope details collapsible below sm. */
function ScopeToggleButton({
  expanded,
  controlsId,
  closedLabel,
  openLabel,
  surfaceClassName = 'bg-[#202325]',
  onToggle,
}: ScopeToggleButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={expanded}
      aria-controls={controlsId}
      className={`inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg border border-white/15 px-3.5 py-2.5 text-left text-xs font-bold text-[#fcb80b] transition-colors hover:border-[#fcb80b]/60 sm:hidden ${surfaceClassName}`}
    >
      <span>{expanded ? openLabel : closedLabel}</span>
      <ChevronDown
        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
          expanded ? 'rotate-180' : ''
        }`}
        aria-hidden="true"
      />
    </button>
  );
}

export function ServicesPage() {
  usePageMeta(ROUTE_META['/services']);
  const [expandedScopes, setExpandedScopes] = useState<Record<string, boolean>>({});

  const toggleScope = (id: string) => {
    setExpandedScopes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const isNablExpanded = Boolean(expandedScopes['nabl-readiness']);

  return (
    <div>
      <PageHero
        title={SERVICES_DATA.heading}
        subtitle={SERVICES_DATA.intro}
        backgroundImage="/media/images/service_image_new.webp"
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Services' }]}
      />

      {/* 2x2 Services Grid */}
      <section className="border-b border-white/10 bg-canvas py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
            {SERVICES_DATA.blocks.map((block, idx) => {
              const Icon = SERVICE_ICONS[block.id] ?? Compass;
              const introParagraph = block.paragraphs[0];
              const detailParagraphs = block.paragraphs.slice(1);
              const hasDetails =
                detailParagraphs.length > 0 ||
                Boolean(block.bullets && block.bullets.length > 0) ||
                Boolean(block.note);
              const isExpanded = Boolean(expandedScopes[block.id]);
              const scopePanelId = `${block.id}-scope`;

              return (
                <article
                  key={block.id}
                  id={block.id}
                  className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-[#1a1c1e] shadow-[var(--ml-shadow-card)] transition-colors hover:border-[#fcb80b]/60"
                >
                  <div>
                    {block.image && (
                      <div className="relative overflow-hidden border-b border-white/10 bg-[#141617]">
                        <SkeletonImage
                          src={block.image}
                          alt={block.imageAlt || block.title}
                          aspectRatio="auto"
                          objectFit="contain"
                          wrapperClassName="h-36 sm:h-auto sm:aspect-[16/10] !bg-[#141617]"
                          className="sm:object-cover brightness-[0.94] contrast-[1.03] transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141617]/55 via-transparent to-transparent"
                        />
                        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-[#fcb80b]/45 bg-[#151718]/92 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[#fcb80b] backdrop-blur-xs tabular-nums">
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Service 0{idx + 1}</span>
                        </span>
                      </div>
                    )}

                    <div className="space-y-3 p-4 sm:space-y-4 sm:p-6">
                      <h2 className="font-display text-xl font-black tracking-tight text-ink sm:text-2xl">
                        {block.title}
                      </h2>

                      {introParagraph && (
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {introParagraph}
                        </p>
                      )}

                      {hasDetails && (
                        <>
                          <ScopeToggleButton
                            expanded={isExpanded}
                            controlsId={scopePanelId}
                            closedLabel={`View scope & deliverables${block.bullets?.length ? ` (${block.bullets.length})` : ''}`}
                            openLabel="Hide scope & deliverables"
                            onToggle={() => toggleScope(block.id)}
                          />

                          <div
                            id={scopePanelId}
                            className={`${isExpanded ? 'block' : 'hidden'} space-y-3 sm:block sm:space-y-4`}
                          >
                            {detailParagraphs.length > 0 && (
                              <div className="space-y-2.5">
                                {detailParagraphs.map((p) => (
                                  <p key={p} className="text-sm leading-relaxed text-ink-muted">
                                    {p}
                                  </p>
                                ))}
                              </div>
                            )}

                            {block.bullets && block.bullets.length > 0 && (
                              <div className="pt-1">
                                {block.listHeading && (
                                  <h3 className="text-xs font-bold tracking-wider uppercase text-ink-secondary">
                                    {block.listHeading}
                                  </h3>
                                )}
                                <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                                  {block.bullets.map((bullet) => (
                                    <li
                                      key={bullet}
                                      className="flex items-start gap-2 rounded-xl border border-white/10 bg-[#202325] px-3 py-2 text-xs text-ink-secondary"
                                    >
                                      <CheckCircle2
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#fcb80b]"
                                        aria-hidden="true"
                                      />
                                      <span className="leading-snug">{bullet}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {block.note && (
                              <p className="rounded-xl border border-[#fcb80b]/30 bg-[#fcb80b]/[0.07] px-3.5 py-2.5 text-xs font-medium leading-relaxed text-[#e4e4e7]">
                                {block.note}
                              </p>
                            )}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-white/10 bg-[#16181a] px-4 py-3.5 sm:px-6 sm:py-4">
                    <Link
                      to="/contact"
                      className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-lg bg-[#fcb80b] px-4 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#fcb900]"
                    >
                      <span>{SERVICE_CTA_LABELS[block.id] ?? 'Discuss this service'}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* NABL ISO/IEC 17025 Readiness Consultation */}
      <section id="nabl-readiness" className="bg-surface py-9 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#1b1e20] p-4 shadow-[var(--ml-shadow-card)] sm:p-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#fcb80b] via-[#fcb80b]/40 to-transparent"
            />

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
              <div className="min-w-0 space-y-4 lg:col-span-6">
                <div className="inline-flex items-center gap-2 rounded-md border border-[#fcb80b]/35 bg-[#fcb80b]/10 px-3 py-1 text-xs font-bold text-[#fcb80b]">
                  <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {SERVICES_DATA.nablDetails.standard} · {SERVICES_DATA.nablDetails.body}
                  </span>
                </div>

                <h2 className="font-display text-2xl font-black tracking-tight text-[#ffffff] sm:text-3xl">
                  Test Laboratory Accreditation Readiness
                </h2>

                <p className="text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
                  {SERVICES_DATA.nablDetails.summary}
                </p>

                <div className="pt-1 sm:pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#fcb80b] px-5 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#fcb900] sm:w-auto"
                  >
                    <span>Request NABL Readiness Consultation</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="min-w-0 space-y-3 lg:col-span-6">
                <ScopeToggleButton
                  expanded={isNablExpanded}
                  controlsId="nabl-readiness-scope"
                  closedLabel={`View compliance checklist (${SERVICES_DATA.nablDetails.readinessAreas.length})`}
                  openLabel="Hide compliance checklist"
                  surfaceClassName="bg-[#232629]"
                  onToggle={() => toggleScope('nabl-readiness')}
                />

                <div
                  id="nabl-readiness-scope"
                  className={`${isNablExpanded ? 'block' : 'hidden'} space-y-3 sm:block`}
                >
                  <h3 className="text-xs font-bold tracking-wider uppercase text-ink-secondary">
                    Accreditation Readiness Scope
                  </h3>

                  <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {SERVICES_DATA.nablDetails.readinessAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#232629] p-3 text-xs text-ink-secondary sm:p-3.5 sm:text-sm"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#fcb80b]"
                          aria-hidden="true"
                        />
                        <span className="leading-snug">{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
