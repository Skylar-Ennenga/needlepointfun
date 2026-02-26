import { createStorefrontApiClient } from '@shopify/storefront-api-client';

// Shared Storefront API client — reused across all queries and mutations.
export const client = createStorefrontApiClient({
  storeDomain: process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN!,
  apiVersion: '2026-01',
  publicAccessToken: process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
});

// ─── Type definitions ─────────────────────────────────────────────────────────

export interface MoneyV2 {
  amount: string;
  currencyCode: string;
}

/** Lightweight product shape used in grids / product cards */
export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  availableForSale: boolean;
  priceRange: {
    minVariantPrice: MoneyV2;
  };
  compareAtPriceRange: {
    minVariantPrice: MoneyV2;
  };
  featuredImage: {
    url: string;
    altText: string | null;
    width: number;
    height: number;
  } | null;
  variants: {
    nodes: {
      id: string;
      availableForSale: boolean;
    }[];
  };
}

/** Full product shape used on the product detail page */
export interface ShopifyProductDetail {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  vendor: string;
  productType: string;
  tags: string[];
  seo: {
    title: string | null;
    description: string | null;
  };
  priceRange: {
    minVariantPrice: MoneyV2;
    maxVariantPrice: MoneyV2;
  };
  compareAtPriceRange: {
    minVariantPrice: MoneyV2;
  };
  featuredImage: {
    url: string;
    altText: string | null;
    width: number;
    height: number;
  } | null;
  images: {
    nodes: {
      id: string;
      url: string;
      altText: string | null;
      width: number;
      height: number;
    }[];
  };
  options: {
    id: string;
    name: string;
    values: string[];
  }[];
  variants: {
    nodes: {
      id: string;
      title: string;
      availableForSale: boolean;
      price: MoneyV2;
      compareAtPrice: MoneyV2 | null;
      selectedOptions: {
        name: string;
        value: string;
      }[];
    }[];
  };
}

export interface ShopifyCollection {
  id: string;
  title: string;
  handle: string;
  description: string;
  image: {
    url: string;
    altText: string | null;
    width: number;
    height: number;
  } | null;
}

// ─── Queries ──────────────────────────────────────────────────────────────────

/** Fetch up to `count` products for product grids */
export async function getProducts(count = 20): Promise<ShopifyProduct[]> {
  const query = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        nodes {
          id
          title
          handle
          description
          availableForSale
          priceRange {
            minVariantPrice { amount currencyCode }
          }
          compareAtPriceRange {
            minVariantPrice { amount currencyCode }
          }
          featuredImage {
            url
            altText
            width
            height
          }
          variants(first: 1) {
            nodes {
              id
              availableForSale
            }
          }
        }
      }
    }
  `;

  const { data, errors } = await client.request(query, {
    variables: { first: count },
  });

  if (errors) {
    console.error('Shopify getProducts error:', errors);
    return [];
  }

  return (data as { products: { nodes: ShopifyProduct[] } })?.products?.nodes ?? [];
}

/** Fetch a single product by its handle for the product detail page */
export async function getProduct(
  handle: string
): Promise<ShopifyProductDetail | null> {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        descriptionHtml
        availableForSale
        vendor
        productType
        tags
        seo { title description }
        priceRange {
          minVariantPrice { amount currencyCode }
          maxVariantPrice { amount currencyCode }
        }
        compareAtPriceRange {
          minVariantPrice { amount currencyCode }
        }
        featuredImage { url altText width height }
        images(first: 10) {
          nodes { id url altText width height }
        }
        options {
          id
          name
          values
        }
        variants(first: 100) {
          nodes {
            id
            title
            availableForSale
            price { amount currencyCode }
            compareAtPrice { amount currencyCode }
            selectedOptions { name value }
          }
        }
      }
    }
  `;

  const { data, errors } = await client.request(query, {
    variables: { handle },
  });

  if (errors) {
    console.error('Shopify getProduct error:', errors);
    return null;
  }

  return (data as { product: ShopifyProductDetail | null })?.product ?? null;
}

/** Fetch all collections for the category grid */
export async function getCollections(count = 20): Promise<ShopifyCollection[]> {
  const query = `
    query GetCollections($first: Int!) {
      collections(first: $first) {
        nodes {
          id
          title
          handle
          description
          image { url altText width height }
        }
      }
    }
  `;

  const { data, errors } = await client.request(query, {
    variables: { first: count },
  });

  if (errors) {
    console.error('Shopify getCollections error:', errors);
    return [];
  }

  return (
    (data as { collections: { nodes: ShopifyCollection[] } })?.collections
      ?.nodes ?? []
  );
}
