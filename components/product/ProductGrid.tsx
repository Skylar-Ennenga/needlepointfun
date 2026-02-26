// ProductGrid — responsive grid wrapper for ProductCard components.
// Server Component.

import { ShopifyProduct } from '@/lib/shopify';
import { ProductCard } from './ProductCard';
import { cn } from '@/lib/utils';

interface ProductGridProps {
  products: ShopifyProduct[];
  className?: string;
  columns?: 2 | 3 | 4;
}

export function ProductGrid({
  products,
  className,
  columns = 4,
}: ProductGridProps) {
  if (!products.length) {
    return (
      <p className="text-center text-[var(--brand-muted)] py-16">
        No products found.
      </p>
    );
  }

  return (
    <div
      className={cn(
        'grid gap-4 sm:gap-6',
        columns === 2 && 'grid-cols-1 sm:grid-cols-2',
        columns === 3 && 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        columns === 4 &&
          'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
