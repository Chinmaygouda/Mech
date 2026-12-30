import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs: readonly BreadcrumbItem[];
  backgroundImage?: string;
}

export function PageHero({
  title,
  subtitle,
  breadcrumbs,
  backgroundImage = '/media/images/slider-1.jpg',
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 bg-[#222222] text-[#ffffff]">
      <img
        src={backgroundImage}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#111111]/94 via-[#222222]/86 to-[#222222]/74"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#fcb80b] via-[#fcb80b]/35 to-transparent"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-14 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-2.5 flex flex-wrap items-center gap-1 text-xs text-[#f4f4f4]/75 sm:mb-4 sm:gap-1.5">
          {breadcrumbs.map((crumb, idx) => (
            <span key={crumb.label} className="inline-flex items-center gap-1 sm:gap-1.5">
              {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-[#fcb80b]" aria-hidden="true" />}
              {crumb.to ? (
                <Link
                  to={crumb.to}
                  className="inline-flex min-h-[44px] min-w-[44px] items-center font-medium transition-colors hover:text-[#fcb80b] sm:min-h-0 sm:min-w-0"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="inline-flex min-h-[44px] items-center font-semibold text-[#fcb80b] sm:min-h-0" aria-current="page">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="font-display text-[1.85rem] font-black leading-[1.12] tracking-tight text-[#ffffff] sm:text-4xl lg:text-5xl">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[#f4f4f4]/85 sm:mt-3 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
