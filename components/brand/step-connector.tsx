import { cn } from '@/lib/utils';

interface StepConnectorProps {
  className?: string;
}

export function StepConnector({ className }: StepConnectorProps) {
  return (
    <svg
      viewBox="0 0 80 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn('h-4 w-20', className)}
    >
      <line
        x1="4"
        y1="8"
        x2="68"
        y2="8"
        stroke="var(--border-strong)"
        strokeWidth="1.25"
        strokeDasharray="3 4"
      />
      <circle cx="4" cy="8" r="2.5" fill="var(--muted-text)" />
      <circle cx="72" cy="8" r="3" fill="var(--primary)" />
    </svg>
  );
}
