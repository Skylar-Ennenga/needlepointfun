// Collection page — async Server Component.
// Fetches a collection and its products by handle.
// ISR: regenerates every hour; new collections allowed via dynamicParams.

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProductsByCollection, getCollections } from '@/lib/shopify';
import { ProductGrid } from '@/components/product/ProductGrid';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const collections = await getCollections(50);
  return collections.map((c) => ({ handle: c.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const collection = await getProductsByCollection(handle, 1);

  if (!collection) return {};

  return {
    title: `${collection.title} — Stitch & Sass`,
    description: collection.description || undefined,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const collection = await getProductsByCollection(handle);

  if (!collection) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Collection header */}
      <div className="mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--brand-ink)] mb-2">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="text-sm text-[var(--brand-muted)] max-w-2xl leading-relaxed">
            {collection.description}
          </p>
        )}
        <p className="text-xs text-[var(--brand-muted)] mt-3">
          {collection.products.nodes.length} product
          {collection.products.nodes.length !== 1 ? 's' : ''}
        </p>
      </div>

      <ProductGrid products={collection.products.nodes} />
    </div>
  );
}
