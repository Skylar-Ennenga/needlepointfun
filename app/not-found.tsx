// Custom 404 page

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-6xl font-bold text-[var(--brand-border)] mb-2">404</p>
      <p className="text-4xl mb-6">✳</p>
      <h1 className="text-2xl font-bold text-[var(--brand-ink)] mb-3">
        Page Not Found
      </h1>
      <p className="text-[var(--brand-muted)] mb-8 max-w-sm">
        This page took off like a dropped needle — who knows where it went. Let&apos;s get you back on track.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="rounded-md border border-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
        >
          Go Home
        </Link>
        <Link
          href="/shop"
          className="rounded-md bg-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
        >
          Shop All Canvases
        </Link>
      </div>
    </div>
  );
}
