'use client';

// CategoryGrid — 4-tile grid linking to product collections.
// Falls back to static tiles if Shopify collections aren't set up yet.
// Scroll-triggered entrance via Framer Motion.

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ShopifyCollection } from '@/lib/shopify';

const STATIC_CATEGORIES = [
  { title: 'All Needlepoint', handle: 'all', description: 'Browse everything' },
  { title: 'Canvases', handle: 'canvases', description: 'Hand-painted & printed canvases' },
  { title: 'Digital Downloads', handle: 'digital-downloads', description: 'Print at home patterns' },
  { title: 'Accessories', handle: 'accessories', description: 'Thread, frames & tools' },
];

interface CategoryGridProps {
  collections?: ShopifyCollection[];
}

export function CategoryGrid({ collections = [] }: CategoryGridProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const items =
    collections.length > 0
      ? collections.slice(0, 4).map((c) => ({
          title: c.title,
          handle: c.handle,
          description: c.description,
          imageUrl: c.image?.url,
          imageAlt: c.image?.altText,
        }))
      : STATIC_CATEGORIES.map((c) => ({ ...c, imageUrl: undefined, imageAlt: undefined }));

  return (
    <section ref={ref} className="py-16 px-4 sm:px-8 mx-auto max-w-7xl">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="text-2xl sm:text-3xl font-bold text-[var(--brand-ink)] text-center mb-10"
      >
        Shop by Category
      </motion.h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {items.map((item, i) => (
          <motion.div
            key={item.handle}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              href={
                item.handle === 'all'
                  ? '/shop'
                  : `/collections/${item.handle}`
              }
              className="group relative flex flex-col overflow-hidden rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)] aspect-square hover:shadow-md transition-shadow"
            >
              {/* Image or placeholder */}
              <div className="relative flex-1 overflow-hidden">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt || item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-stone-100 to-stone-200 flex items-center justify-center">
                    <span className="text-stone-300 text-5xl select-none">✳</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors" />
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent">
                <p className="text-white font-semibold text-sm leading-tight">{item.title}</p>
                {item.description && (
                  <p className="text-white/75 text-xs mt-0.5 line-clamp-1">{item.description}</p>
                )}
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
