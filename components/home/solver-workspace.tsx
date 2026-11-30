'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  FileText,
  House,
  Info,
  Laptop,
  MessageCircle,
  Paperclip,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import {
  PROBLEM_CATEGORIES,
  PROBLEM_MAX_LENGTH,
  SOLVING_MODES,
  type ProblemCategory,
  type SolvingModeId,
  validateProblemInput,
} from '@/lib/resolve-preview';
import { cn } from '@/lib/utils';
import { ResolveMark } from '@/components/brand/resolve-mark';

const CATEGORY_ICONS: Record<ProblemCategory['iconName'], typeof Laptop> = {
  laptop: Laptop,
  wallet: Wallet,
  'file-text': FileText,
  'book-open': BookOpen,
  briefcase: BriefcaseBusiness,
  house: House,
};

export function SolverWorkspace() {
  const [problemText, setProblemText] = useState('');
  const [selectedMode, setSelectedMode] = useState<SolvingModeId>('instant');
  const [previewOpen, setPreviewOpen] = useState(false);
  const [activeCategoryTitle, setActiveCategoryTitle] = useState<string | null>(
    null
  );

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const previewCloseRef = useRef<HTMLButtonElement>(null);
  const previewSubmitRef = useRef<HTMLButtonElement>(null);

  const validation = validateProblemInput(problemText, PROBLEM_MAX_LENGTH);
  const activeMode = SOLVING_MODES[selectedMode];

  const closePreview = () => {
    setPreviewOpen(false);
    window.requestAnimationFrame(() => {
      const submitButton = previewSubmitRef.current;
      if (submitButton && !submitButton.disabled) {
        submitButton.focus();
      } else {
        textareaRef.current?.focus();
      }
    });
  };

  useEffect(() => {
    if (!previewOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closePreview();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const focusTimer = window.setTimeout(() => {
      previewCloseRef.current?.focus();
    }, 20);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [previewOpen]);

  const handleCategoryPick = (category: ProblemCategory) => {
    setProblemText(category.starterPrompt);
    setActiveCategoryTitle(category.title);
    setPreviewOpen(false);
    const target = document.getElementById('problem-entry');
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.setTimeout(
      () => textareaRef.current?.focus(),
      prefersReducedMotion ? 0 : 180
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validation.canPreview) {
      textareaRef.current?.focus();
      return;
    }
    setPreviewOpen(true);
  };

  return (
    <>
      <section
        id="problem-entry"
        aria-labelledby="workspace-heading"
        className="border-b border-border/70 py-14 sm:py-18 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-soft">
              Problem-entry workspace · Phase 1 preview
            </p>
            <h2
              id="workspace-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Describe what you are working through
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-secondary">
              Write in plain words, choose how you want to explore it, and
              preview the workflow coming in Phase 2.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="mt-8 rounded-2xl border border-border bg-surface p-5 sm:p-7"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="problem-description"
                className="text-sm font-semibold text-foreground"
              >
                Your situation
              </label>
              <div className="flex items-center gap-3 text-xs text-muted tabular-nums">
                {activeCategoryTitle && (
                  <>
                    <span className="text-secondary">
                      Starter topic: {activeCategoryTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span
                  className={cn(
                    validation.isOverLimit ? 'font-semibold text-danger' : ''
                  )}
                >
                  {problemText.length} / {PROBLEM_MAX_LENGTH} characters
                </span>
              </div>
            </div>

            <textarea
              ref={textareaRef}
              id="problem-description"
              name="problemDescription"
              rows={4}
              value={problemText}
              onChange={(event) => {
                setProblemText(event.target.value);
                if (activeCategoryTitle) setActiveCategoryTitle(null);
              }}
              placeholder="Describe what's going on. What are you trying to figure out?"
              aria-describedby="problem-entry-help"
              aria-invalid={validation.isOverLimit}
              className="mt-3 w-full resize-y rounded-xl border border-border bg-background px-4 py-3.5 text-base leading-relaxed text-foreground placeholder:text-muted/80 transition-colors duration-150 focus:border-primary focus:outline-none"
            />

            <div className="mt-4 flex flex-col gap-4 border-t border-border/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="File and image attachments arrive in Phase 2"
                  className="inline-flex min-h-[40px] cursor-not-allowed items-center gap-2 whitespace-nowrap rounded-lg border border-border/80 bg-background-elevated/60 px-3.5 py-2 text-xs font-medium text-muted opacity-75"
                >
                  <Paperclip className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Attach file</span>
                  <span aria-hidden="true">·</span>
                  <span>Phase 2</span>
                </button>

                {problemText.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setProblemText('');
                      setActiveCategoryTitle(null);
                      setPreviewOpen(false);
                      textareaRef.current?.focus();
                    }}
                    className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium text-secondary transition-colors duration-150 hover:bg-surface-elevated hover:text-foreground"
                  >
                    Clear text
                  </button>
                )}
              </div>

              <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-4">
                <span className="text-xs text-secondary">
                  Mode: <strong className="font-semibold text-foreground">{activeMode.name}</strong>
                </span>
                <button
                  ref={previewSubmitRef}
                  type="submit"
                  disabled={!validation.canPreview}
                  className={cn(
                    'inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors duration-150',
                    validation.canPreview
                      ? 'bg-primary text-foreground hover:bg-primary-hover cursor-pointer'
                      : 'cursor-not-allowed border border-border bg-background-elevated text-muted'
                  )}
                >
                  <span>Find a way forward</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              id="problem-entry-help"
              className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-muted"
            >
              <Info
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p>
                {validation.message ? (
                  <span
                    role={validation.isOverLimit ? 'status' : undefined}
                    className={validation.isOverLimit ? 'text-danger' : 'text-secondary'}
                  >
                    {validation.message}{' '}
                  </span>
                ) : null}
                <span>
                  Live problem solving launches in Phase 2. Submitting here opens
                  a transparent workflow preview without generating a fabricated
                  AI response.
                </span>
              </p>
            </div>
          </form>

          {previewOpen && (
            <div
              role="region"
              aria-labelledby="phase1-preview-title"
              className="mt-5 rounded-2xl border border-primary/60 bg-background-elevated p-5 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
                <div className="flex items-center gap-3">
                  <ResolveMark size={24} />
                  <div>
                    <p className="text-xs font-medium text-primary-soft">
                      Workflow preview · Coming in Phase 2
                    </p>
                    <h3
                      id="phase1-preview-title"
                      className="font-display text-lg font-semibold text-foreground"
                    >
                      {activeMode.name} session preview
                    </h3>
                  </div>
                </div>
                <button
                  ref={previewCloseRef}
                  type="button"
                  onClick={closePreview}
                  aria-label="Close workflow preview"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-border text-secondary transition-colors duration-150 hover:bg-surface hover:text-foreground"
                >
                  <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12">
                <div className="md:col-span-7">
                  <p className="text-xs font-medium text-muted">
                    Captured prompt
                  </p>
                  <p className="mt-1.5 rounded-xl border border-border bg-background p-4 text-sm leading-relaxed text-foreground">
                    {problemText.trim()}
                  </p>
                </div>

                <div className="flex flex-col justify-between md:col-span-5">
                  <div>
                    <p className="text-xs font-medium text-muted">
                      Next in Phase 2
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                      {activeMode.previewNote}
                    </p>
                    <p className="mt-3 text-xs text-muted">
                      Planned format: {activeMode.sampleOutputLabel}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMode(
                          selectedMode === 'instant' ? 'guided' : 'instant'
                        )
                      }
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-border bg-surface px-3.5 py-2 text-xs font-medium text-foreground transition-colors duration-150 hover:border-border-strong hover:bg-surface-elevated"
                    >
                      Switch to{' '}
                      {selectedMode === 'instant'
                        ? 'Guided Solve'
                        : 'Instant Solve'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Two Solving Modes */}
          <div className="mt-10">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="font-display text-lg font-semibold text-foreground">
                Two ways to work through a problem
              </h3>
              <p className="text-xs text-muted">
                Select a mode to preview how Resolve approaches your input
              </p>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {(Object.values(SOLVING_MODES) as typeof SOLVING_MODES[SolvingModeId][]).map(
                (mode) => {
                  const isSelected = selectedMode === mode.id;
                  const Icon = mode.id === 'instant' ? Zap : MessageCircle;

                  return (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setSelectedMode(mode.id)}
                      aria-pressed={isSelected}
                      className={cn(
                        'group flex w-full flex-col justify-between rounded-2xl border p-6 text-left transition-colors duration-150 cursor-pointer',
                        isSelected
                          ? 'border-primary bg-surface-elevated'
                          : 'border-border bg-surface hover:border-border-strong hover:bg-surface-elevated/60'
                      )}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span
                              className={cn(
                                'inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-colors duration-150',
                                isSelected
                                  ? 'border-primary/40 bg-primary/15 text-primary'
                                  : 'border-border bg-background-elevated text-secondary group-hover:text-foreground'
                              )}
                            >
                              <Icon
                                className="h-5 w-5"
                                strokeWidth={1.75}
                                aria-hidden="true"
                              />
                            </span>
                            <div>
                              <p className="text-xs font-medium text-muted">
                                {mode.metadataLabel}
                              </p>
                              <h4 className="font-display text-lg font-semibold text-foreground">
                                {mode.name}
                              </h4>
                            </div>
                          </div>

                          <span
                            className={cn(
                              'inline-flex items-center gap-1.5 text-xs font-medium',
                              isSelected ? 'text-primary-soft' : 'text-muted'
                            )}
                          >
                            {isSelected ? (
                              <>
                                <Check
                                  className="h-3.5 w-3.5"
                                  strokeWidth={2.25}
                                  aria-hidden="true"
                                />
                                <span>Selected</span>
                              </>
                            ) : (
                              <span>Select</span>
                            )}
                          </span>
                        </div>

                        <p className="mt-4 text-sm leading-relaxed text-secondary">
                          {mode.description}
                        </p>
                      </div>

                      <p className="mt-4 border-t border-border/70 pt-3 text-xs text-muted">
                        Output style · {mode.sampleOutputLabel}
                      </p>
                    </button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Common Problem Categories */}
      <section
        id="categories"
        aria-labelledby="categories-heading"
        className="border-b border-border/70 py-14 sm:py-18 lg:py-20"
      >
        <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-primary-soft">
              Everyday starting points
            </p>
            <h2
              id="categories-heading"
              className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              Common areas people bring to Resolve
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-secondary">
              Choose any area to load a realistic starter problem into the
              workspace above.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PROBLEM_CATEGORIES.map((category) => {
              const Icon = CATEGORY_ICONS[category.iconName];

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => handleCategoryPick(category)}
                  className="group flex min-h-[164px] w-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 text-left transition-colors duration-150 hover:border-border-strong hover:bg-surface-elevated cursor-pointer"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background-elevated text-secondary transition-colors duration-150 group-hover:border-primary/40 group-hover:text-primary">
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-secondary">
                      {category.description}
                    </p>
                  </div>

                  <span className="mt-4 text-xs font-medium text-muted transition-colors duration-150 group-hover:text-primary-soft">
                    Load sample prompt
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
