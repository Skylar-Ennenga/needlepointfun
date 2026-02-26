'use client';

// ProductGallery — large main image with thumbnail strip below.
// Uses Embla for the thumbnail strip. Clicking a thumb syncs the main image.

import { useState, useCallback } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';

interface GalleryImage {
  id: string;
  url: string;
  altText: string | null;
  width: number;
  height: number;
}

interface ProductGalleryProps {
  images: GalleryImage[];
  title: string;
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [thumbsRef] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
  });

  const selected = images[selectedIndex];

  const onThumbClick = useCallback((index: number) => {
    setSelectedIndex(index);
  }, []);

  if (!images.length) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[var(--brand-border)] bg-[var(--brand-surface)]">
        <Image
          src={selected.url}
          alt={selected.altText || title}
          fill
          priority
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div ref={thumbsRef} className="overflow-hidden">
          <div className="flex gap-3">
            {images.map((image, index) => (
              <button
                key={image.id}
                onClick={() => onThumbClick(index)}
                className={`relative flex-none h-20 w-20 overflow-hidden rounded-lg border-2 transition-colors ${
                  index === selectedIndex
                    ? 'border-[var(--brand-primary)]'
                    : 'border-[var(--brand-border)] hover:border-[var(--brand-muted)]'
                }`}
              >
                <Image
                  src={image.url}
                  alt={image.altText || `${title} view ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
