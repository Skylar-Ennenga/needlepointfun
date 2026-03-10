// Shipping & Returns policy page — static Server Component.
// Placeholder copy — review and customize before launch.

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shipping & Returns — Stitch & Sass',
};

export default function ShippingPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h1 className="text-3xl font-bold text-[var(--brand-ink)] mb-10">
        Shipping &amp; Returns
      </h1>

      <div className="space-y-10 text-sm text-[var(--brand-muted)] leading-relaxed">
        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Shipping
          </h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>Orders are processed and shipped within 2–3 business days.</li>
            <li>Standard domestic shipping: 3–7 business days after dispatch.</li>
            <li>Expedited shipping options are available at checkout.</li>
            <li>Free standard shipping on orders over $75.</li>
            <li>
              International shipping is available — rates are calculated at
              checkout.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Returns
          </h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>
              We accept returns within 30 days of delivery for unused, unstitched
              canvases in original condition.
            </li>
            <li>Items must be unwashed, unstamped, and in original packaging.</li>
            <li>Digital downloads are non-refundable.</li>
            <li>
              To start a return, please{' '}
              <Link
                href="/contact"
                className="underline hover:text-[var(--brand-ink)] transition-colors"
              >
                contact us
              </Link>{' '}
              with your order number.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Damaged or Missing Items
          </h2>
          <p>
            If your order arrives damaged or is missing items, please reach out
            within 7 days of delivery and we&apos;ll make it right — no
            questions asked.
          </p>
        </section>

        <p className="text-xs pt-6 border-t border-[var(--brand-border)]">
          Policies last updated {new Date().getFullYear()}. Subject to change
          without notice.
        </p>
      </div>
    </div>
  );
}
