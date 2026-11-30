import { cn } from '@/lib/utils';

interface ResolveMarkProps {
  className?: string;
  size?: number;
}

export function ResolveMark({ className, size = 28 }: ResolveMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      <path
        d="M16 4.5C9.64873 4.5 4.5 9.64873 4.5 16C4.5 22.3513 9.64873 27.5 16 27.5C20.5208 27.5 24.4326 24.8926 26.3143 21.1"
        stroke="currentColor"
        strokeOpacity="0.38"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M16 9.25C12.2721 9.25 9.25 12.2721 9.25 16C9.25 19.7279 12.2721 22.75 16 22.75C18.6986 22.75 21.0282 21.1674 22.1048 18.875"
        stroke="currentColor"
        strokeOpacity="0.88"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <line
        x1="16"
        y1="16"
        x2="24.2"
        y2="10.2"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2.35" fill="currentColor" />
      <circle cx="24.2" cy="10.2" r="2.4" fill="var(--primary)" />
    </svg>
  );
}
