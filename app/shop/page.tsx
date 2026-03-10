// Shop page — async Server Component.
// Fetches all products with optional sort from ?sort= query param.
// ISR: regenerates every hour.

import type { Metadata } from 'next';
import { getProducts, type ProductSortKey } from '@/lib/shopify';
import { ProductGrid } from '@/components/product/ProductGrid';
import { SortSelect } from '@/components/shop/SortSelect';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Shop — Stitch & Sass',
  description: 'Browse all needlepoint canvases, accessories, and digital downloads from Stitch & Sass.',
};

type SortOption = {
  sortKey: ProductSortKey;
  reverse: boolean;
};

const SORT_OPTIONS: Record<string, SortOption> = {
  newest: { sortKey: 'CREATED_AT', reverse: true },
  'price-asc': { sortKey: 'PRICE', reverse: false },
  'price-desc': { sortKey: 'PRICE', reverse: true },
  'title-asc': { sortKey: 'TITLE', reverse: false },
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ sort?: string }>;
}) {
  const { sort } = await searchParams;
  const sortOption = sort ? SORT_OPTIONS[sort] : undefined;

  const products = await getProducts(250, sortOption);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page header */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[var(--brand-ink)] mb-1">
            All Products
          </h1>
          <p className="text-sm text-[var(--brand-muted)]">
            {products.length} product{products.length !== 1 ? 's' : ''}
          </p>
        </div>
        <SortSelect currentSort={sort} />
      </div>

      <ProductGrid products={products} />
    </div>
  );
}
