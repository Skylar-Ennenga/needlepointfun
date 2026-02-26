// Home page — async Server Component.
// Calls Shopify directly (no 'use client', no API round-trip, no React Query).
// ISR: page data regenerates in the background every hour.

import { getProducts, getCollections } from '@/lib/shopify';
import { HeroSection } from '@/components/home/HeroSection';
import { IntroSection } from '@/components/home/IntroSection';
import { CategoryGrid } from '@/components/home/CategoryGrid';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';

export const revalidate = 3600; // 1 hour ISR

export default async function HomePage() {
  // Fetch both in parallel — no waterfall
  const [products, collections] = await Promise.all([
    getProducts(16),
    getCollections(),
  ]);

  return (
    <>
      <HeroSection />
      <IntroSection />
      <CategoryGrid collections={collections} />
      <FeaturedProducts products={products.slice(0, 8)} heading="New Arrivals" />
      {products.length > 8 && (
        <div className="pb-8">
          <FeaturedProducts products={products.slice(8)} heading="Best Sellers" />
        </div>
      )}
    </>
  );
}
