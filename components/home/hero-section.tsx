import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ResolveSignal } from '@/components/brand/resolve-signal';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-border/70"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-10 px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-14 lg:grid-cols-12 lg:gap-12 lg:pt-14 lg:pb-16">
        <div className="lg:col-span-7">
          <p className="text-sm font-medium tracking-wide text-primary-soft">
            Your personal problem-solving space
          </p>

          <h1
            id="hero-heading"
            className="mt-4 max-w-xl font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-bold leading-[1.07] tracking-tight text-foreground text-balance"
          >
            Every problem has a{' '}
            <span className="text-primary">starting point.</span>
          </h1>

          <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-secondary sm:text-lg">
            Life gets complicated. Tell us what is happening and get a clearer
            idea of what to do next.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#problem-entry"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              <span>Start with your problem</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>

            <Link
              href="#how-it-works"
              className="inline-flex min-h-[46px] items-center justify-center whitespace-nowrap rounded-lg border border-border bg-background-elevated/60 px-5 py-3 text-sm font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface"
            >
              See how it works
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mx-auto w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[360px]">
            <ResolveSignal />
          </div>
        </div>
      </div>
    </section>
  );
}
