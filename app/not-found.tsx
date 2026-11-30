import Link from 'next/link';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center px-5 py-20 sm:px-8">
          <section
            className="w-full max-w-xl text-center"
            aria-labelledby="not-found-title"
          >
          <p className="text-sm font-semibold tracking-wide text-primary-soft">
            404 · Page not found
          </p>
          <h1
            id="not-found-title"
            className="mt-4 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance"
          >
            This path doesn&apos;t lead anywhere.
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-secondary">
            The page may have moved or the address may be mistyped. Choose a
            familiar starting point and keep moving forward.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              Return home
            </Link>
            <Link
              href="/discover"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-background-elevated"
            >
              Explore Discover
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
