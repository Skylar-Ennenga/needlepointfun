import type { MetadataRoute } from 'next';
import { getProducts, getCollections } from '@/lib/shopify';

export const revalidate = 3600; // regenerate every hour, same as product/collection pages

const STATIC_ROUTES = [
  { url: '/', priority: 1.0 },
  { url: '/shop', priority: 0.9 },
  { url: '/search', priority: 0.6 },
  { url: '/about', priority: 0.5 },
  { url: '/contact', priority: 0.5 },
  { url: '/policies/privacy', priority: 0.3 },
  { url: '/policies/shipping', priority: 0.3 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const now = new Date();

  const [products, collections] = await Promise.all([
    getProducts(250),
    getCollections(50),
  ]);

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(({ url, priority }) => ({
    url: `${base}${url}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority,
  }));

  const productEntries: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/products/${p.handle}`,
    lastModified: now,
    changeFrequency: 'daily',
    priority: 0.8,
  }));

  const collectionEntries: MetadataRoute.Sitemap = collections.map((c) => ({
    url: `${base}/collections/${c.handle}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...staticEntries, ...productEntries, ...collectionEntries];
}
