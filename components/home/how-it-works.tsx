import { StepConnector } from '@/components/brand/step-connector';
import { Reveal } from '@/components/ui/reveal';

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: "Tell us what's happening",
    description:
      'Describe the situation in your own words. You do not need to know the perfect question.',
  },
  {
    number: '02',
    title: 'Get clarity',
    description:
      'Resolve helps break down the situation, identify useful options and explain what matters.',
  },
  {
    number: '03',
    title: 'Take your next step',
    description:
      'Receive a practical plan that you can work through one action at a time.',
  },
] as const;

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="border-b border-border/70 py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-primary-soft">How it works</p>
          <h2
            id="how-it-works-heading"
            className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
          >
            From an unclear problem to a calm plan
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-secondary">
            Instant Solve and Guided Solve share the same underlying goal: turn
            overwhelm into ordered action.
          </p>
        </div>

        <Reveal className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          {HOW_IT_WORKS_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="relative flex flex-col justify-between rounded-2xl border border-border bg-background-elevated/70 p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-2xl font-bold tracking-tight text-primary tabular-nums">
                    {step.number}
                  </span>
                  {index < HOW_IT_WORKS_STEPS.length - 1 && (
                    <StepConnector className="hidden lg:block" />
                  )}
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-secondary">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
