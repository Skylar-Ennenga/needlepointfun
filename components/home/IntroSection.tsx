'use client';

// IntroSection — "Meet your new hobby" section.
// Wave SVG at the top bleeds from the hero; 2-col layout below.
// Scroll-triggered entrance via Framer Motion + react-intersection-observer.

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface IntroSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  headline?: string;
  body?: string;
  ctaText?: string;
  ctaHref?: string;
}

export function IntroSection({
  imageSrc,
  imageAlt = 'Needlepoint canvas close-up',
  headline = 'Meet Your New Hobby',
  body = `Needlepoint isn't your grandmother's craft—well, maybe it is, but you're going to love it anyway. We design canvases with personality: funny, chic, sentimental, and everything in between. Whether you're a total beginner or a seasoned stitcher, there's a canvas here with your name on it.`,
  ctaText = 'Learn How to Start',
  ctaHref = '/learn/getting-started',
}: IntroSectionProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative">
      {/* Wave divider — bleeds from hero */}
      <div className="wave-divider -mt-1 text-[var(--brand-surface)]">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="bg-[var(--brand-surface)] py-20 px-4 sm:px-8">
        <div
          ref={ref}
          className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-200"
          >
            {imageSrc ? (
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            ) : (
              /* Placeholder pattern */
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-stone-400 text-sm">[ Lifestyle image ]</p>
              </div>
            )}
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-[var(--brand-ink)] leading-tight">
              {headline}
            </h2>
            <p className="text-[var(--brand-muted)] leading-relaxed text-base sm:text-lg">
              {body}
            </p>
            <Link
              href={ctaHref}
              className="self-start inline-block rounded-md border border-[var(--brand-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
            >
              {ctaText}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
