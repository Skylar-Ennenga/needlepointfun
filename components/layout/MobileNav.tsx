'use client';

// MobileNav — hamburger button + slide-in drawer for small screens.
// Uses the same shadcn Sheet already used by CartDrawer, keeping the pattern consistent.
// NavbarShell imports this as a leaf Client Component so it stays a Server Component.

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Search, User } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
];

const UTILITY_LINKS = [
  { label: 'Search', href: '/search', icon: Search },
  { label: 'Account', href: '/account', icon: User },
];

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  function close() {
    setIsOpen(false);
  }

  return (
    <>
      {/* Hamburger trigger — only visible below md breakpoint */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden p-2 text-[var(--brand-ink)] hover:text-[var(--brand-primary)] transition-colors"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" strokeWidth={1.5} />
      </button>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="left"
          className="flex flex-col w-72 p-0 bg-white border-r border-[var(--brand-border)]"
        >
          {/* Header */}
          <SheetHeader className="flex flex-row items-center justify-between px-6 py-4 border-b border-[var(--brand-border)]">
            <SheetTitle className="text-base font-semibold text-[var(--brand-ink)] tracking-tight">
              Stitch &amp; Sass
            </SheetTitle>
            <button
              onClick={close}
              className="p-1 rounded-md text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors"
              aria-label="Close navigation menu"
            >
              <X className="h-5 w-5" />
            </button>
          </SheetHeader>

          {/* Primary nav links */}
          <nav className="flex-1 px-4 py-6 space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                className={`block rounded-md px-3 py-2.5 text-sm font-medium tracking-wide uppercase transition-colors ${
                  pathname === link.href
                    ? 'bg-[var(--brand-surface)] text-[var(--brand-ink)]'
                    : 'text-[var(--brand-muted)] hover:bg-[var(--brand-surface)] hover:text-[var(--brand-ink)]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Utility links */}
          <div className="border-t border-[var(--brand-border)] px-4 py-4 space-y-1">
            {UTILITY_LINKS.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className="flex items-center gap-3 rounded-md px-3 py-2.5 text-sm text-[var(--brand-muted)] hover:bg-[var(--brand-surface)] hover:text-[var(--brand-ink)] transition-colors"
              >
                <Icon className="h-4 w-4" strokeWidth={1.5} />
                {label}
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
