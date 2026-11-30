import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';

export const metadata: Metadata = {
  title: 'Privacy — Resolve',
  description: 'Phase 1 privacy notice for the Resolve product foundation.',
};

export default function PrivacyPage() {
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
            Privacy in Resolve
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-secondary">
            <p>
              This Phase 1 release is a frontend product foundation. Any text
              you enter in the problem-entry preview stays in your browser
              session and is never sent to a remote AI model, analytics tracker,
              or database.
            </p>
            <p>
              Before user accounts and persistent storage are introduced in
              Phase 4, a complete privacy policy covering data retention,
              encryption in transit, and deletion controls will be published
              here.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
