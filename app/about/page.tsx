import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { ResolveSignal } from '@/components/brand/resolve-signal';

export const metadata: Metadata = {
  title: 'About — Resolve',
  description:
    'Learn why Resolve exists and how Instant Solve and Guided Solve turn uncertainty into practical next steps.',
};

const ROADMAP_PHASES = [
  {
    phase: 'Phase 01',
    title: 'Product foundation & visual system',
    status: 'Current build',
    summary:
      'Brand architecture, accessible responsive homepage, solving-mode concepts, and problem-entry preview.',
  },
  {
    phase: 'Phase 02',
    title: 'Solver workspace interface',
    status: 'Upcoming',
    summary:
      'Dedicated workspace shell, input validation, attachment UI, and responsive conversation layout.',
  },
  {
    phase: 'Phase 03',
    title: 'Shared problem-solving engine',
    status: 'Planned',
    summary:
      'Unified Instant Solve and Guided Solve engine with clarifying questions and seamless mode handoff.',
  },
  {
    phase: 'Phase 04',
    title: 'Accounts & saved history',
    status: 'Planned',
    summary:
      'Optional user sign-in, saved action plans, and persistent step progress across sessions.',
  },
] as const;

export default function AboutPage() {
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

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-primary-soft">
                About Resolve
              </p>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
                Less confusion. More progress.
              </h1>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-secondary">
                Resolve is built for the everyday moments where you know
                something isn&rsquo;t working—a slow computer, a tense email, a
                tangled budget, or a new subject—and need a calm, structured way
                to decide what to do next.
              </p>
              <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-secondary">
                Rather than treating every question like an open-ended chat
                thread, Resolve pairs quick structured answers (Instant Solve)
                with clarifying conversation (Guided Solve) on top of one shared
                context.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto max-w-[260px]">
                <ResolveSignal />
              </div>
            </div>
          </div>

          <div className="mt-14 border-t border-border/80 pt-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground">
              Phased build approach
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-secondary">
              Each phase is shipped cleanly and honestly—without pretending
              future capabilities are already live.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              {ROADMAP_PHASES.map((item) => (
                <div
                  key={item.phase}
                  className="rounded-2xl border border-border bg-surface p-6"
                >
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-primary-soft tabular-nums">
                      {item.phase}
                    </span>
                    <span className="text-muted">{item.status}</span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-secondary">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <Link
              href="/#problem-entry"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              <span>Return to workspace preview</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
