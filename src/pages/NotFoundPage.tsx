import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | Mechanic Labs',
    description: 'The requested page could not be found on Mechanic Labs.',
  });

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface border border-border-strong text-accent-text">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <h1 className="mt-5 font-display text-4xl font-black text-ink">Page Not Found</h1>
      <p className="mt-3 text-base text-ink-muted">
        The route you opened does not exist. Navigate back to Mechanic Labs home or product categories.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink hover:bg-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/products"
          className="inline-flex min-h-[44px] items-center rounded-lg border border-border-strong bg-surface px-5 py-2.5 text-sm font-bold text-ink hover:border-accent"
        >
          Explore Products
        </Link>
      </div>
    </div>
  );
}

