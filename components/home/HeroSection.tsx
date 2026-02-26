'use client';

// HeroSection — full-bleed image with overlay text and CTA.
// Swap `imageSrc` and copy via props (or CMS) when design assets arrive.

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface HeroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  headline?: string;
  subheadline?: string;
  ctaText?: string;
  ctaHref?: string;
}

const PLACEHOLDER_HEADLINE = 'The Hobby You Never Knew You Needed';
const PLACEHOLDER_SUB = 'Canvases packed with personality. Threads full of sass. Your next obsession starts here.';

export function HeroSection({
  imageSrc,
  imageAlt = 'Hero — Stitch & Sass',
  headline = PLACEHOLDER_HEADLINE,
  subheadline = PLACEHOLDER_SUB,
  ctaText = 'Shop All Canvases',
  ctaHref = '/shop',
}: HeroSectionProps) {
  return (
    <section className="relative w-full h-[70vh] min-h-[480px] max-h-[800px] overflow-hidden bg-[var(--brand-surface)]">
      {/* Background image */}
      {imageSrc ? (
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      ) : (
        /* Placeholder gradient until real image arrives */
        <div className="absolute inset-0 bg-gradient-to-br from-stone-100 to-stone-200" />
      )}

      {/* Subtle dark scrim for legibility */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-end pb-16 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-xl"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            {headline}
          </h1>
          <p className="text-white/90 text-base sm:text-lg mb-8 leading-relaxed">
            {subheadline}
          </p>
          <Link
            href={ctaHref}
            className="inline-block rounded-md bg-white px-8 py-3 text-sm font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-surface)] transition-colors"
          >
            {ctaText}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
