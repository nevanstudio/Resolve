import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { ResolveMark } from '@/components/brand/resolve-mark';
import { MobileNavigation } from './mobile-navigation';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-[76px] w-full max-w-[1240px] items-center justify-between gap-8 px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-display text-xl font-bold tracking-tight text-foreground transition-opacity duration-150 hover:opacity-90"
        >
          <ResolveMark size={26} />
          <span>{siteConfig.wordmark}</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 md:flex"
        >
          {siteConfig.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-secondary underline-offset-4 transition-colors duration-150 hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/#problem-entry"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover md:inline-flex"
          >
            Start solving
          </Link>
          <MobileNavigation />
        </div>
      </div>
    </header>
  );
}
