import { cn } from '@/lib/utils';

interface ResolveSignalProps {
  className?: string;
}

export function ResolveSignal({ className }: ResolveSignalProps) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn('h-auto w-full select-none', className)}
    >
      {/* Subtle coordinate crosshair */}
      <line
        x1="180"
        y1="24"
        x2="180"
        y2="336"
        stroke="var(--border)"
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <line
        x1="24"
        y1="180"
        x2="336"
        y2="180"
        stroke="var(--border)"
        strokeWidth="1"
        strokeDasharray="3 6"
      />

      {/* Fine cardinal coordinate ticks */}
      <line x1="180" y1="36" x2="180" y2="48" stroke="var(--muted-text)" strokeWidth="1.25" />
      <line x1="180" y1="312" x2="180" y2="324" stroke="var(--muted-text)" strokeWidth="1.25" />
      <line x1="36" y1="180" x2="48" y2="180" stroke="var(--muted-text)" strokeWidth="1.25" />
      <line x1="312" y1="180" x2="324" y2="180" stroke="var(--muted-text)" strokeWidth="1.25" />

      {/* Outer reference ring */}
      <circle
        cx="180"
        cy="180"
        r="134"
        stroke="var(--border)"
        strokeWidth="1"
      />

      {/* Incomplete orbital path 1 */}
      <path
        d="M 180 62 A 118 118 0 1 0 288 227"
        stroke="var(--foreground)"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Incomplete orbital path 2 (inner focus) */}
      <path
        d="M 108 134 A 84 84 0 1 0 250 132"
        stroke="var(--foreground)"
        strokeOpacity="0.72"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      {/* Subtle inner calibration ring */}
      <circle
        cx="180"
        cy="180"
        r="46"
        stroke="var(--border-strong)"
        strokeWidth="1"
      />

      {/* Restrained orbiting signal node & radial sighting vector */}
      <g className="animate-resolve-orbit">
        <line
          x1="180"
          y1="180"
          x2="264"
          y2="97"
          stroke="var(--primary)"
          strokeOpacity="0.5"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle
          cx="264"
          cy="97"
          r="11"
          stroke="var(--primary)"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <circle cx="264" cy="97" r="5" fill="var(--primary)" />
      </g>

      {/* Secondary coordinate markers */}
      <circle cx="96" cy="242" r="2.5" fill="var(--secondary-text)" fillOpacity="0.55" />
      <circle cx="264" cy="242" r="2.5" fill="var(--secondary-text)" fillOpacity="0.35" />

      {/* Central core */}
      <circle cx="180" cy="180" r="10" fill="var(--surface-elevated)" stroke="var(--foreground)" strokeOpacity="0.5" strokeWidth="1.25" />
      <circle cx="180" cy="180" r="4" fill="var(--foreground)" />
    </svg>
  );
}
