// ProductCard — used in grids and horizontal scroll strips.
// Server Component safe (no hooks, no client state).

import Link from 'next/link';
import Image from 'next/image';
import { ShopifyProduct } from '@/lib/shopify';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: ShopifyProduct;
  className?: string;
}

function formatPrice(amount: string, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(parseFloat(amount));
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { handle, title, description, priceRange, compareAtPriceRange, featuredImage, availableForSale } = product;

  const price = priceRange.minVariantPrice;
  const compareAtPrice = compareAtPriceRange?.minVariantPrice;
  const isOnSale =
    compareAtPrice &&
    parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

  return (
    <Link
      href={`/products/${handle}`}
      className={cn(
        'group relative flex flex-col bg-white overflow-hidden rounded-lg border border-[var(--brand-border)] transition-shadow hover:shadow-md',
        className
      )}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
        {!availableForSale && (
          <span className="inline-block rounded-full bg-[var(--brand-ink)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Sold Out
          </span>
        )}
        {isOnSale && availableForSale && (
          <span className="inline-block rounded-full bg-[var(--brand-accent)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
            Sale
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative aspect-square w-full overflow-hidden bg-[var(--brand-surface)]">
        {featuredImage ? (
          <Image
            src={featuredImage.url}
            alt={featuredImage.altText || title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="h-full w-full bg-[var(--brand-surface)]" />
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h2 className="text-sm font-semibold text-[var(--brand-ink)] line-clamp-2 leading-snug">
          {title}
        </h2>

        {description && (
          <p className="text-xs text-[var(--brand-muted)] line-clamp-2 leading-relaxed">
            {description}
          </p>
        )}

        {/* Price row */}
        <div className="mt-auto flex items-baseline gap-2 pt-2">
          <span
            className={cn(
              'text-sm font-semibold',
              availableForSale
                ? 'text-[var(--brand-ink)]'
                : 'text-[var(--brand-muted)]'
            )}
          >
            {formatPrice(price.amount, price.currencyCode)}
          </span>
          {isOnSale && (
            <span className="text-xs text-[var(--brand-muted)] line-through">
              {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
