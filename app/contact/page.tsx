// Contact page — static Server Component.
// Swap the placeholder email for the real one before launch.

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Stitch & Sass',
  description: 'Get in touch with Stitch & Sass.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <h1 className="text-3xl font-bold text-[var(--brand-ink)] mb-4">
        Get in Touch
      </h1>
      <p className="text-[var(--brand-muted)] mb-10 leading-relaxed">
        Have a question about your order, a canvas, or just want to say hi?
        We&apos;d love to hear from you.
      </p>

      <div className="space-y-4 text-sm text-[var(--brand-muted)]">
        <p>
          The best way to reach us is by email. We typically respond within 1–2
          business days.
        </p>
        <p>
          <strong className="text-[var(--brand-ink)]">Email:</strong>{' '}
          {/* TODO: replace with real email before launch */}
          <a
            href="mailto:hello@stitchandsass.com"
            className="underline hover:text-[var(--brand-ink)] transition-colors"
          >
            hello@stitchandsass.com
          </a>
        </p>
        <p className="text-xs pt-6 border-t border-[var(--brand-border)]">
          For order issues, please include your order number in your message so
          we can help you faster.
        </p>
      </div>
    </div>
  );
}
