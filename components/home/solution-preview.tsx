'use client';

import { useState } from 'react';
import { CheckCircle2, Circle, RotateCcw } from 'lucide-react';
import { EXAMPLE_SOLUTION, calculateStepProgress } from '@/lib/resolve-preview';
import { cn } from '@/lib/utils';

export function SolutionPreview() {
  const [completedIds, setCompletedIds] = useState<string[]>([]);

  const progress = calculateStepProgress(EXAMPLE_SOLUTION.steps, completedIds);

  const toggleStep = (id: string) => {
    setCompletedIds((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <section
      aria-labelledby="solution-preview-heading"
      className="border-b border-border/70 py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-primary-soft">
              {EXAMPLE_SOLUTION.label} · Static sample
            </p>
            <h2
              id="solution-preview-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl text-balance"
            >
              Structured clarity, not a wall of text
            </h2>
            <p className="mt-3 text-base leading-relaxed text-secondary">
              Instead of burying you in long paragraphs, Resolve organizes what
              to check first, what to skip, and how to move forward one step at
              a time.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-muted">
              This card demonstrates static sample output for Phase 1. You can
              check off steps to preview the interactive action plan layout.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-4">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="font-semibold text-primary-soft">
                    {EXAMPLE_SOLUTION.label}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Technology</span>
                  <span aria-hidden="true">·</span>
                  <span>Instant Solve sample</span>
                </div>

                {completedIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setCompletedIds([])}
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-xs font-medium text-secondary transition-colors duration-150 hover:text-foreground cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    <span>Reset steps</span>
                  </button>
                )}
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-muted">Sample problem</p>
                <p className="mt-1 font-display text-lg font-semibold leading-snug text-foreground">
                  &ldquo;{EXAMPLE_SOLUTION.problem}&rdquo;
                </p>
                <p className="mt-3 text-sm leading-relaxed text-secondary">
                  {EXAMPLE_SOLUTION.summary}
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-secondary tabular-nums">
                  <span className="font-medium text-foreground">
                    Suggested next steps
                  </span>
                  <span>
                    {progress.completedCount} of {progress.totalCount} steps
                    checked ({progress.percent}%)
                  </span>
                </div>
                <div
                  role="progressbar"
                  aria-valuenow={progress.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Sample action plan progress"
                  className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-background"
                >
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-200"
                    style={{ width: `${progress.percent}%` }}
                  />
                </div>
              </div>

              <ul className="mt-5 space-y-2.5">
                {EXAMPLE_SOLUTION.steps.map((step, idx) => {
                  const isChecked = completedIds.includes(step.id);

                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => toggleStep(step.id)}
                        aria-pressed={isChecked}
                        className={cn(
                          'flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition-colors duration-150 cursor-pointer',
                          isChecked
                            ? 'border-success/50 bg-background-elevated/80'
                            : 'border-border bg-background/60 hover:border-border-strong hover:bg-background-elevated/50'
                        )}
                      >
                        {isChecked ? (
                          <CheckCircle2
                            className="mt-0.5 h-5 w-5 shrink-0 text-success"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        ) : (
                          <Circle
                            className="mt-0.5 h-5 w-5 shrink-0 text-muted"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs font-medium text-muted tabular-nums">
                              0{idx + 1}
                            </span>
                            <span
                              className={cn(
                                'text-sm font-semibold',
                                isChecked
                                  ? 'text-secondary line-through'
                                  : 'text-foreground'
                              )}
                            >
                              {step.title}
                            </span>
                          </div>
                          <p className="mt-1 text-sm leading-relaxed text-secondary">
                            {step.detail}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
