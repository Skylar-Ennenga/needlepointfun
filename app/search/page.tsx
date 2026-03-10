// Search page — async Server Component.
// Reads ?q= from the URL and fetches matching products from Shopify.

import type { Metadata } from 'next';
import { searchProducts } from '@/lib/shopify';
import { ProductGrid } from '@/components/product/ProductGrid';
import { SearchInput } from '@/components/search/SearchInput';

export const metadata: Metadata = {
  title: 'Search — Stitch & Sass',
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = q?.trim() ?? '';
  const products = query ? await searchProducts(query) : [];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--brand-ink)] mb-6">
        Search
      </h1>

      <div className="mb-8">
        <SearchInput initialValue={query} />
      </div>

      {query && (
        <p className="text-sm text-[var(--brand-muted)] mb-6">
          {products.length} result{products.length !== 1 ? 's' : ''} for &ldquo;
          {query}&rdquo;
        </p>
      )}

      {query && products.length === 0 && (
        <div className="py-16 text-center">
          <p className="text-[var(--brand-muted)] text-base mb-2">
            No products found for &ldquo;{query}&rdquo;
          </p>
          <p className="text-sm text-[var(--brand-muted)]">
            Try a different search term or{' '}
            <a
              href="/shop"
              className="underline hover:text-[var(--brand-ink)] transition-colors"
            >
              browse all products
            </a>
            .
          </p>
        </div>
      )}

      {products.length > 0 && <ProductGrid products={products} />}

      {!query && (
        <p className="text-sm text-[var(--brand-muted)]">
          Enter a search term above to find products.
        </p>
      )}
    </div>
  );
}
