// Privacy Policy page — static Server Component.
// Placeholder copy — review with a lawyer before launch if needed.

import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Stitch & Sass',
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h1 className="text-3xl font-bold text-[var(--brand-ink)] mb-10">
        Privacy Policy
      </h1>

      <div className="space-y-8 text-sm text-[var(--brand-muted)] leading-relaxed">
        <p>
          Stitch &amp; Sass (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
          &ldquo;our&rdquo;) is committed to protecting your privacy. This
          policy describes how we collect, use, and share information about you
          when you visit our store or make a purchase.
        </p>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Information We Collect
          </h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>
              Name, email address, and shipping address when you place an order.
            </li>
            <li>
              Payment information — processed securely by Shopify Payments. We
              never see or store your full card details.
            </li>
            <li>
              Browsing behavior on our site via cookies, to improve your
              shopping experience.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            How We Use Your Information
          </h2>
          <ul className="space-y-2 list-disc list-inside">
            <li>To fulfill and ship your orders.</li>
            <li>To send order confirmations and shipping updates.</li>
            <li>
              To send marketing emails if you opt in — you can unsubscribe at
              any time.
            </li>
            <li>To improve our site and customer experience.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Sharing Your Information
          </h2>
          <p>
            We do not sell your personal information. We share data only with
            service providers necessary to operate our store (e.g., Shopify,
            shipping carriers).
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Cookies
          </h2>
          <p>
            We use cookies to maintain your shopping cart and improve site
            performance. By continuing to use our site you consent to our use of
            cookies.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-[var(--brand-ink)] mb-3">
            Your Rights
          </h2>
          <p>
            You may request access to, correction of, or deletion of your
            personal data by{' '}
            <Link
              href="/contact"
              className="underline hover:text-[var(--brand-ink)] transition-colors"
            >
              contacting us
            </Link>
            .
          </p>
        </section>

        <p className="text-xs pt-6 border-t border-[var(--brand-border)]">
          Policy last updated {new Date().getFullYear()}.
        </p>
      </div>
    </div>
  );
}
