import Link from 'next/link';
import { siteConfig } from '@/config/site';
import { ResolveMark } from '@/components/brand/resolve-mark';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-background-elevated/60">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-12 sm:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-foreground"
            >
              <ResolveMark size={24} />
              <span>{siteConfig.wordmark}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-secondary">
              {siteConfig.promise} Turn everyday uncertainty into practical next
              steps.
            </p>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-muted">
              Resolve provides structured problem-solving guidance and is not a
              substitute for qualified medical, legal, or financial advice.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">
              Product
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footerLinks.product.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-secondary transition-colors duration-150 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-foreground">
              Foundation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.footerLinks.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[32px] items-center text-sm text-secondary transition-colors duration-150 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border/80 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} Resolve. Phase 1 product foundation.</p>
          <p>Built for clarity, restraint, and practical momentum.</p>
        </div>
      </div>
    </footer>
  );
}
