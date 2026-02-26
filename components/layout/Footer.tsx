// Footer — Server Component.

import Link from 'next/link';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { NewsletterForm } from './NewsletterForm';

const SHOP_LINKS = [
  { label: 'All Products', href: '/shop' },
  { label: 'Canvases', href: '/collections/canvases' },
  { label: 'Digital Downloads', href: '/collections/digital-downloads' },
  { label: 'Accessories', href: '/collections/accessories' },
  { label: 'New Arrivals', href: '/collections/new-arrivals' },
];

const LEARN_LINKS = [
  { label: 'Getting Started', href: '/learn/getting-started' },
  { label: 'How to Needlepoint', href: '/learn/how-to' },
  { label: 'Thread Guide', href: '/learn/thread-guide' },
  { label: 'FAQ', href: '/faq' },
];

const COMPANY_LINKS = [
  { label: 'Our Story', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Shipping & Returns', href: '/policies/shipping' },
  { label: 'Privacy Policy', href: '/policies/privacy' },
];

export function Footer() {
  return (
    <footer className="bg-[var(--brand-surface)] border-t border-[var(--brand-border)] mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand column */}
          <div className="space-y-4">
            <p className="text-xl font-semibold tracking-tight text-[var(--brand-ink)]">
              Stitch & Sass
            </p>
            <p className="text-sm text-[var(--brand-muted)] leading-relaxed max-w-xs">
              Bringing personality to needlepoint, one canvas at a time. The hobby you never knew you needed.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-[var(--brand-muted)] hover:text-[var(--brand-primary)] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-[var(--brand-muted)] hover:text-[var(--brand-primary)] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="text-[var(--brand-muted)] hover:text-[var(--brand-primary)] transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--brand-ink)]">Shop</h3>
            <ul className="space-y-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Learn links */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--brand-ink)]">Learn</h3>
            <ul className="space-y-3">
              {LEARN_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Newsletter */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--brand-ink)]">Company</h3>
            <ul className="space-y-3 mb-8">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter — Client Component island */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-ink)] mb-2">
                Stay in the loop
              </p>
              <NewsletterForm />
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-[var(--brand-border)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--brand-muted)]">
            © {new Date().getFullYear()} Stitch & Sass. All rights reserved.
          </p>
          <p className="text-xs text-[var(--brand-muted)]">
            Made with ♥ and a whole lot of thread.
          </p>
        </div>
      </div>
    </footer>
  );
}
