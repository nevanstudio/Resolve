import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="final-cta-heading"
            className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance"
          >
            You don&rsquo;t have to figure everything out at once.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-secondary sm:text-lg">
            Start with what&rsquo;s happening. We&rsquo;ll help you find a
            useful next step.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="#problem-entry"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover"
            >
              <span>Start with your problem</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
