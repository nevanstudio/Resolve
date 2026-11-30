import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Compass } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { PROBLEM_CATEGORIES } from '@/lib/resolve-preview';

export const metadata: Metadata = {
  title: 'Discover — Resolve',
  description:
    'Preview upcoming curated problem guides and everyday starting points in Resolve.',
};

export default function DiscoverPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto w-full max-w-[1240px] px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-secondary transition-colors duration-150 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="mt-8 max-w-2xl">
            <div className="flex items-center gap-2.5 text-sm font-medium text-primary-soft">
              <Compass className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Discover · Planned for Phase 5</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Curated guides for common situations
            </h1>
            <p className="mt-4 text-base leading-relaxed text-secondary">
              In later phases, Discover will bring together structured guides,
              starter checklists, and practical frameworks across everyday
              topics—without requiring you to start from a blank page.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEM_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-surface p-6"
              >
                <div>
                  <p className="text-xs font-medium text-muted">
                    Category preview
                  </p>
                  <h2 className="mt-2 font-display text-lg font-semibold text-foreground">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {category.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border/70 pt-4">
                  <p className="text-xs text-muted">Example starting point</p>
                  <p className="mt-1 text-xs leading-relaxed text-secondary">
                    &ldquo;{category.starterPrompt}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-border bg-background-elevated/80 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Try the Phase 1 problem-entry preview
              </h2>
              <p className="mt-1.5 text-sm text-secondary">
                Describe any situation on the homepage to preview Instant Solve
                and Guided Solve workflows.
              </p>
            </div>
            <Link
              href="/#problem-entry"
              className="mt-4 inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover sm:mt-0"
            >
              <span>Open workspace preview</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
