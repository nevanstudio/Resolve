'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Menu, X, ArrowRight } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { ResolveMark } from '@/components/brand/resolve-mark';

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const drawer = drawerRef.current;
    if (!drawer) return;

    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';

    const getFocusable = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter((el) => el.offsetParent !== null);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeMenu();
        return;
      }

      if (event.key === 'Tab') {
        const focusable = getFocusable();
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey) {
          if (document.activeElement === first) {
            event.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    drawer.addEventListener('keydown', handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      drawer.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
    };
  }, [isOpen, closeMenu]);

  useEffect(() => {
    if (!isOpen) return;
    const trigger = triggerRef.current;
    return () => {
      trigger?.focus();
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-drawer"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-background-elevated/70 text-foreground transition-colors duration-150 hover:bg-surface"
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex justify-end bg-background/85 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            id="mobile-nav-drawer"
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeMenu();
              }
            }}
          >
            <div
              ref={drawerRef}
              className="flex h-dvh w-full max-w-xs flex-col justify-between border-l border-border bg-background-elevated p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <Link
                    href="/"
                    onClick={closeMenu}
                    className="inline-flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-foreground"
                  >
                    <ResolveMark size={24} />
                    <span>{siteConfig.wordmark}</span>
                  </Link>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={closeMenu}
                    aria-label="Close navigation menu"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border text-foreground transition-colors duration-150 hover:bg-surface"
                  >
                    <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile" className="mt-6 flex flex-col gap-1">
                  {siteConfig.navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={closeMenu}
                      className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-secondary transition-colors duration-150 hover:bg-surface hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="border-t border-border pt-5">
                <Link
                  href="/#problem-entry"
                  onClick={closeMenu}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-foreground transition-colors duration-150 hover:bg-primary-hover"
                >
                  <span>Start solving</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                </Link>
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {siteConfig.promise}
                </p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
