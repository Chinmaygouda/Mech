import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Download } from 'lucide-react';
import { PageHero } from '../components/shared/PageHero';
import { SkeletonImage } from '../components/ui/SkeletonImage';
import { getProjectBySlug, PROJECT_SHOWCASES } from '../data/homeData';
import { getProjectMeta } from '../data/seoMeta';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);
  usePageMeta(getProjectMeta(slug));

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold text-ink">Project Showcase Not Found</h1>
        <p className="mt-3 text-ink-muted">Explore our delivered rigs and testing hardware below.</p>
        <div className="mt-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:bg-accent-hover"
          >
            <span>View all products</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const related = PROJECT_SHOWCASES.filter((p) => p.slug !== project.slug).slice(0, 3);
  const isPortrait = project.slug === 'durability-and-endurance-fixtures';

  return (
    <div>
      <PageHero
        title={project.title}
        subtitle={project.shortDescription}
        backgroundImage={project.image}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: project.categoryLabel, to: project.productRoute },
          { label: project.title },
        ]}
      />

      <section className="bg-canvas py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-border-strong bg-[#191919] shadow-[var(--ml-shadow-card)]">
                <SkeletonImage
                  src={project.image}
                  alt={project.imageAlt}
                  aspectRatio={isPortrait ? '4/3' : '16/10'}
                  objectFit={isPortrait ? 'contain' : 'cover'}
                  wrapperClassName="!bg-[#191919]"
                />
              </div>
            </div>

            <div className="min-w-0 space-y-6 lg:col-span-6">
              <div>
                <span className="inline-flex rounded-md border border-border bg-surface px-3 py-1 text-xs font-bold text-accent-text">
                  {project.categoryLabel}
                </span>
                <h2 className="mt-3 font-display text-2xl font-bold text-ink">
                  Engineering Overview
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">{project.overview}</p>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-ink">Technical Scope</h3>
                <ul className="mt-2.5 space-y-2 text-sm text-ink-muted">
                  {project.technicalScope.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-base font-bold text-ink">Applications</h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-ink-muted">
                  {project.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-text" aria-hidden="true" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-2 sm:flex sm:flex-wrap sm:gap-3">
                <Link
                  to="/contact"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:bg-accent-hover"
                >
                  <span>Discuss a similar requirement</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {project.brochurePdf && (
                  <a
                    href={project.brochurePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface px-4 py-2.5 text-sm font-bold text-ink hover:border-accent"
                  >
                    <Download className="h-4 w-4 text-accent-text" aria-hidden="true" />
                    <span>Download Brochure</span>
                  </a>
                )}

                <Link
                  to={project.productRoute}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-border-strong px-4 py-2.5 text-sm font-semibold text-ink-muted hover:border-accent hover:text-ink"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to {project.categoryLabel}</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Related projects */}
          <div className="mt-12 border-t border-border pt-8 sm:mt-16 sm:pt-10">
            <h2 className="font-display text-xl font-bold text-ink">More Delivered Systems</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-3 sm:gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/projects/${rel.slug}`}
                  className="group min-w-0 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-accent"
                >
                  <div className="text-xs font-semibold text-accent-text">{rel.categoryLabel}</div>
                  <h3 className="mt-1 font-display text-base font-bold text-ink group-hover:text-accent-text">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-ink-muted line-clamp-2">{rel.shortDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

