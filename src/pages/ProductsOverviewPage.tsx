import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { PROJECT_SHOWCASES } from '../data/homeData';
import { PRODUCT_CATEGORIES } from '../data/productsData';
import { ROUTE_META } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProductsOverviewPage() {
  usePageMeta(ROUTE_META['/products']);

  return (
    <div>
      <PageHero
        title="Products"
        subtitle="Automated test rigs, vibration and airbag fixtures, passive safety lab hardware, and custom special purpose machines engineered in Pune."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Products' }]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {PRODUCT_CATEGORIES.map((category) => (
              <article
                key={category.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-[var(--ml-shadow-card)] transition-colors duration-200 hover:border-accent"
              >
                <div className="overflow-hidden border-b border-border bg-[#191919]">
                  <SkeletonImage
                    src={category.heroImage}
                    alt={category.heroImageAlt}
                    aspectRatio="16/10"
                    className="transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                  <div>
                    <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">{category.title}</h2>
                    <p className="mt-1.5 text-sm font-medium text-accent-text sm:mt-2">{category.summary}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted line-clamp-3 sm:mt-3">
                      {category.intro}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                      {category.items.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-md border border-border bg-canvas px-2.5 py-1 text-xs font-medium text-ink-muted"
                        >
                          {item.title}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-2 sm:mt-6">
                    <Link
                      to={`/products/${category.slug}`}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink transition-colors hover:bg-accent-hover sm:w-auto"
                    >
                      <span>Explore {category.title}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 border-t border-border pt-10 sm:mt-16 sm:pt-12">
            <h2 className="font-display text-xl font-bold text-ink sm:text-2xl">
              Individual Equipment &amp; Project Showcases
            </h2>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 lg:grid-cols-4">
              {PROJECT_SHOWCASES.map((proj) => (
                <Link
                  key={proj.slug}
                  to={`/projects/${proj.slug}`}
                  className="group flex min-w-0 flex-col justify-between rounded-xl border border-border bg-surface p-3.5 transition-colors duration-200 hover:border-accent sm:p-4"
                >
                  <div>
                    <div className="truncate text-[10.5px] font-semibold text-accent-text sm:text-xs">{proj.categoryLabel}</div>
                    <h3 className="mt-1 font-display text-sm font-bold leading-snug text-ink group-hover:text-accent-text sm:text-base">
                      {proj.title}
                    </h3>
                    <p className="mt-1.5 text-[11.5px] text-ink-muted line-clamp-2 sm:text-xs">{proj.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

