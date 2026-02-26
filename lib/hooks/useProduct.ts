import { useQuery } from '@tanstack/react-query';
import { ShopifyProduct } from '../shopify';

async function fetchProducts(): Promise<ShopifyProduct[]> {
  const res = await fetch('/api/products');
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
}

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: fetchProducts,
  });
}