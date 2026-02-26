'use client';

// FeaturedProducts — horizontally scrollable product strip using Embla Carousel.

import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ShopifyProduct } from '@/lib/shopify';
import { ProductCard } from '@/components/product/ProductCard';

interface FeaturedProductsProps {
  products: ShopifyProduct[];
  heading?: string;
}

export function FeaturedProducts({
  products,
  heading = 'New Arrivals',
}: FeaturedProductsProps) {
  const { ref: inViewRef, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (!products.length) return null;

  return (
    <section ref={inViewRef} className="py-16 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-8"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--brand-ink)]">
            {heading}
          </h2>

          {/* Arrow controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={scrollPrev}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--brand-border)] text-[var(--brand-muted)] hover:text-[var(--brand-ink)] hover:border-[var(--brand-ink)] transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={scrollNext}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--brand-border)] text-[var(--brand-muted)] hover:text-[var(--brand-ink)] hover:border-[var(--brand-ink)] transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Embla viewport — extends to screen edge for overflow feel */}
      <div className="pl-4 sm:pl-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex-none w-[260px] sm:w-[300px]"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
