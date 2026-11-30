import { ShieldCheck } from 'lucide-react';

export function ResponsibleUse() {
  return (
    <section
      aria-labelledby="responsible-use-heading"
      className="border-b border-border/70 py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="rounded-2xl border border-border bg-background-elevated/80 p-6 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface text-primary-soft">
                  <ShieldCheck
                    className="h-5 w-5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <p className="text-sm font-medium text-primary-soft">
                  Honest boundaries
                </p>
              </div>

              <h2
                id="responsible-use-heading"
                className="mt-4 font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl"
              >
                Built to support your judgment, never replace it
              </h2>
              <p className="mt-3 max-w-[65ch] text-base leading-relaxed text-secondary">
                Resolve is designed to help you understand situations and
                identify practical next steps. For high-stakes decisions, use
                qualified professional guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-border/80 pt-6 sm:grid-cols-2 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Clear about uncertainty
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                  Future solving modes will highlight assumptions and missing
                  context rather than guessing with false confidence.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">
                  Transparent scope
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                  Phase 1 focuses purely on product clarity and structure before
                  accounts, storage, or live model integration are enabled.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
