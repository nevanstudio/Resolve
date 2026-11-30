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
  const overlayRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const drawer = drawerRef.current;
    const overlay = overlayRef.current;
    const trigger = triggerRef.current;
    if (!drawer || !overlay) return;

    const focusableSelector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])';
    const getFocusable = () =>
      Array.from(
        drawer.querySelectorAll<HTMLElement>(focusableSelector)
      ).filter(
        (element) =>
          element.getClientRects().length > 0 &&
          element.getAttribute('aria-hidden') !== 'true' &&
          !element.closest('[inert]')
      );

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeMenu();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusable = getFocusable();
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const currentIndex = focusable.indexOf(
        document.activeElement as HTMLElement
      );

      if (event.shiftKey && currentIndex <= 0) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && currentIndex === -1) {
        event.preventDefault();
        first.focus();
      } else if (!event.shiftKey && currentIndex === focusable.length - 1) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (event.target instanceof Node && drawer.contains(event.target)) return;
      (closeButtonRef.current ?? getFocusable()[0])?.focus();
    };

    const desktopQuery = window.matchMedia('(min-width: 48rem)');
    const handleDesktopChange = () => {
      if (desktopQuery.matches) closeMenu();
    };
    desktopQuery.addEventListener('change', handleDesktopChange);

    const background = Array.from(document.body.children)
      .filter((child): child is HTMLElement => child instanceof HTMLElement)
      .filter((child) => child !== overlay)
      .map((element) => ({
        element,
        inert: element.inert,
        ariaHidden: element.getAttribute('aria-hidden'),
      }));
    background.forEach(({ element }) => {
      element.inert = true;
      element.setAttribute('aria-hidden', 'true');
    });

    const scrollY = window.scrollY;
    const previousBodyStyles = {
      overflow: document.body.style.overflow,
      position: document.body.style.position,
      top: document.body.style.top,
      left: document.body.style.left,
      right: document.body.style.right,
      width: document.body.style.width,
    };
    Object.assign(document.body.style, {
      overflow: 'hidden',
      position: 'fixed',
      top: `-${scrollY}px`,
      left: '0',
      right: '0',
      width: '100%',
    });

    document.addEventListener('keydown', handleKeyDown, true);
    document.addEventListener('focusin', handleFocusIn);

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    return () => {
      document.removeEventListener('keydown', handleKeyDown, true);
      document.removeEventListener('focusin', handleFocusIn);
      desktopQuery.removeEventListener('change', handleDesktopChange);
      background.forEach(({ element, inert, ariaHidden }) => {
        element.inert = inert;
        if (ariaHidden === null) {
          element.removeAttribute('aria-hidden');
        } else {
          element.setAttribute('aria-hidden', ariaHidden);
        }
      });
      Object.assign(document.body.style, previousBodyStyles);
      window.scrollTo(0, scrollY);
      window.clearTimeout(focusTimer);
      if (trigger?.getClientRects().length) {
        trigger.focus();
      } else {
        document.querySelector<HTMLElement>('header nav a[href]')?.focus();
      }
    };
  }, [isOpen, closeMenu]);

  return (
    <div className="md:hidden">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'mobile-nav-drawer' : undefined}
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg border border-border bg-background-elevated/70 text-foreground transition-colors duration-150 hover:bg-surface"
      >
        <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={overlayRef}
            className="fixed inset-0 z-50 flex justify-end overflow-y-auto overscroll-contain bg-background/85 backdrop-blur-sm"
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
              className="flex h-dvh w-full max-w-xs flex-col justify-between overflow-y-auto overscroll-contain border-l border-border bg-background-elevated p-6 shadow-2xl"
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
