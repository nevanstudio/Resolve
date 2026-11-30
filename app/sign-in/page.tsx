import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Lock } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export const metadata: Metadata = {
  title: 'Sign in preview — Resolve',
  description:
    'User accounts and saved solution history are planned for Phase 4 of Resolve.',
};

export default function SignInPreviewPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex flex-1 items-center">
        <section className="mx-auto w-full max-w-[680px] px-5 py-16 sm:px-8">
          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-secondary transition-colors duration-150 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <div className="mt-8 rounded-2xl border border-border bg-surface p-7 sm:p-10">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background-elevated text-primary-soft">
              <Lock className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>

            <p className="mt-5 text-xs font-medium text-primary-soft">
              Phase 1 foundation · Accounts not active yet
            </p>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Sign in arrives in Phase 4
            </h1>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              Authentication, saved problems, and cross-session action plan
              history are intentionally excluded from Phase 1 while the core
              product foundation and solver workspace are built.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              No credentials are collected or stored on this preview site.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/#problem-entry"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover"
              >
                <span>Try the problem-entry preview</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center rounded-lg border border-border bg-background-elevated px-4 py-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-elevated"
              >
                View roadmap
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
