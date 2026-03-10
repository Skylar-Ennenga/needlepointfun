// About page — static Server Component.
// All copy is placeholder — your friend should swap in her own story.

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Story — Stitch & Sass',
  description:
    'Stitch & Sass — canvases packed with personality and threads full of sass. Learn our story.',
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h1 className="text-3xl sm:text-4xl font-bold text-[var(--brand-ink)] mb-8">
        Our Story
      </h1>

      <div className="space-y-6 text-[var(--brand-muted)] leading-relaxed text-sm sm:text-base">
        <p className="text-lg text-[var(--brand-ink)]">
          Stitch &amp; Sass was born from a simple idea: needlepoint should be
          as fun to own as it is to stitch.
        </p>

        <p>
          We design canvases with personality — the kind you hang on your wall
          and actually smile at. Whether it&apos;s a witty phrase, a bold
          graphic, or something that just perfectly captures your vibe, every
          canvas in our collection is made to spark joy.
        </p>

        <p>
          We also carry everything you need to get stitching: premium threads,
          accessories, and digital downloads for the crafters who love options.
        </p>

        <h2 className="text-xl font-semibold text-[var(--brand-ink)] pt-4">
          What We Believe
        </h2>
        <ul className="space-y-2 list-disc list-inside">
          <li>Needlepoint is for everyone — beginners and seasoned stitchers alike.</li>
          <li>Great design makes the craft more enjoyable.</li>
          <li>Your stitch time should be your happy time.</li>
        </ul>

        <h2 className="text-xl font-semibold text-[var(--brand-ink)] pt-4">
          The Craft
        </h2>
        <p>
          Each canvas is printed on premium needlepoint canvas and ready to
          stitch right out of the package. We stand behind our materials — if
          something isn&apos;t right, we&apos;ll make it right.
        </p>

        <div className="mt-12 pt-8 border-t border-[var(--brand-border)]">
          <p className="text-sm">
            Questions?{' '}
            <Link
              href="/contact"
              className="underline hover:text-[var(--brand-ink)] transition-colors"
            >
              Get in touch
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
