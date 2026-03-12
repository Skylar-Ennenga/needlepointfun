// NavbarShell — Server Component.
// Static parts (logo, nav links) live here. Interactive islands (cart, search)
// are imported as leaf Client Components so this file never needs 'use client'.

import Link from 'next/link';
import { Search, Heart, User } from 'lucide-react';
import { CartButton } from './CartButton';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { MobileNav } from './MobileNav';

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Learn', href: '/learn' },
  { label: 'About', href: '/about' },
];

export function NavbarShell() {
  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-sm border-b border-[var(--brand-border)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between gap-8">

            {/* Mobile hamburger — Client island, only visible below md */}
            <MobileNav />

            {/* Logo */}
            <Link
              href="/"
              className="flex-shrink-0 text-xl font-semibold tracking-tight text-[var(--brand-ink)] font-[var(--font-heading)]"
            >
              {/* Replace with <Image> when logo asset arrives */}
              Stitch & Sass
            </Link>

            {/* Primary nav — hidden on mobile, shown md+ */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors tracking-wide uppercase"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Icon row — Search, Wishlist, Account are static anchors; Cart is a Client island */}
            <div className="flex items-center gap-1">
              {/* Search + Account hidden on mobile (available inside MobileNav drawer) */}
              <Link
                href="/search"
                className="hidden md:inline-flex p-2 text-[var(--brand-ink)] hover:text-[var(--brand-primary)] transition-colors"
                aria-label="Search"
              >
                <Search className="h-5 w-5" strokeWidth={1.5} />
              </Link>
              <Link
                href="/account/wishlist"
                className="hidden md:inline-flex p-2 text-[var(--brand-ink)] hover:text-[var(--brand-primary)] transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="h-5 w-5" strokeWidth={1.5} />
              </Link>
              <Link
                href="/account"
                className="hidden md:inline-flex p-2 text-[var(--brand-ink)] hover:text-[var(--brand-primary)] transition-colors"
                aria-label="Account"
              >
                <User className="h-5 w-5" strokeWidth={1.5} />
              </Link>
              {/* Client Component island — reads Jotai atom for count badge */}
              <CartButton />
            </div>

          </div>
        </div>
      </header>

      {/* Cart drawer rendered at the layout level so it overlays everything */}
      <CartDrawer />
    </>
  );
}
