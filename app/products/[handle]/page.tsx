// Product detail page — async Server Component.
// Pre-builds all product routes at build time via generateStaticParams.
// ISR: regenerates every hour in the background.

import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getProduct, getProducts } from '@/lib/shopify';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductInfo } from '@/components/product/ProductInfo';
import { ProductDescription } from '@/components/product/ProductDescription';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';

export const revalidate = 3600; // 1 hour ISR
export const dynamicParams = true; // allow new products added after build

// ─── Static params — pre-build every product at build time ───────────────────
export async function generateStaticParams() {
  const products = await getProducts(250); // fetch max
  return products.map((p) => ({ handle: p.handle }));
}

// ─── Dynamic metadata ────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);

  if (!product) return {};

  const title = product.seo.title || product.title;
  const description = product.seo.description || product.description;
  const image = product.featuredImage?.url;

  return {
    title,
    description,
    openGraph: {
      title,
      description: description ?? undefined,
      images: image ? [{ url: image, width: 800, height: 800 }] : [],
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const [product, relatedProducts] = await Promise.all([
    getProduct(handle),
    getProducts(8),
  ]);

  if (!product) notFound();

  // Build image list — prefer the images array, fall back to featuredImage
  const images =
    product.images.nodes.length > 0
      ? product.images.nodes
      : product.featuredImage
      ? [{ ...product.featuredImage, id: 'featured' }]
      : [];

  // JSON-LD structured data for Google rich results
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: images.map((img) => img.url),
    brand: { '@type': 'Brand', name: product.vendor || 'Stitch & Sass' },
    offers: {
      '@type': 'Offer',
      price: product.priceRange.minVariantPrice.amount,
      priceCurrency: product.priceRange.minVariantPrice.currencyCode,
      availability: product.availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        {/* Main product layout — gallery + info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
          {/* Gallery */}
          <ProductGallery images={images} title={product.title} />

          {/* Info */}
          <div className="flex flex-col">
            <ProductInfo product={product} />

            {/* Description accordion-style block below info */}
            {product.descriptionHtml && (
              <div className="mt-10 pt-10 border-t border-[var(--brand-border)]">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-[var(--brand-ink)] mb-4">
                  Description
                </h3>
                <ProductDescription descriptionHtml={product.descriptionHtml} />
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 pt-10 border-t border-[var(--brand-border)]">
            <FeaturedProducts
              products={relatedProducts.filter((p) => p.handle !== handle)}
              heading="You Might Also Like"
            />
          </div>
        )}
      </div>
    </>
  );
}
