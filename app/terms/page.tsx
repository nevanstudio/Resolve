import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export const metadata: Metadata = {
  title: 'Terms — Resolve',
  description: 'Phase 1 terms and responsible-use scope for Resolve.',
};

export default function TermsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto w-full max-w-[760px] px-5 py-14 sm:px-8 sm:py-20">
          <Link
            href="/"
            className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-secondary transition-colors duration-150 hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Back to home</span>
          </Link>

          <p className="mt-8 text-sm font-medium text-primary-soft">
            Phase 1 notice
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground">
            Terms &amp; responsible use
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-secondary">
            <p>
              Resolve is designed to help people clarify everyday problems and
              organize practical next steps. It is not a substitute for
              qualified medical, legal, financial, or emergency professional
              advice.
            </p>
            <p>
              In Phase 1, interactive examples and workflow previews are static
              demonstrations only. Full terms of service will accompany the
              launch of live solving and user accounts in subsequent phases.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
