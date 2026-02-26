'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProductError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl mb-6">✳</p>
      <h2 className="text-2xl font-bold text-[var(--brand-ink)] mb-3">
        Couldn&apos;t load this product
      </h2>
      <p className="text-[var(--brand-muted)] mb-8 max-w-sm">
        Something went wrong while loading this canvas. Try again, or browse all products.
      </p>
      <div className="flex gap-3">
        <button
          onClick={reset}
          className="rounded-md border border-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
        >
          Try again
        </button>
        <Link
          href="/shop"
          className="rounded-md bg-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
        >
          Shop All
        </Link>
      </div>
    </div>
  );
}
