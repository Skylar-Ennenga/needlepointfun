'use client';

// Root error boundary — shown when an unexpected error occurs on the home page.
// Must be 'use client' per Next.js App Router conventions.

import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4 text-center">
      <p className="text-5xl mb-6">✳</p>
      <h2 className="text-2xl font-bold text-[var(--brand-ink)] mb-3">
        Something went wrong
      </h2>
      <p className="text-[var(--brand-muted)] mb-8 max-w-sm">
        We couldn&apos;t load the page. Please try again or check back shortly.
      </p>
      <button
        onClick={reset}
        className="rounded-md bg-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
      >
        Try again
      </button>
    </div>
  );
}
