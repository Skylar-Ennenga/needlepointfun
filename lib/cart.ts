// Shopify Cart API — all mutations and queries.
// This module runs server-side (API routes) only.

import { client } from './shopify';
import { CartData, CartLine } from './store/cartAtoms';

// ─── GraphQL fragments ────────────────────────────────────────────────────────

const CART_FIELDS = `
  id
  checkoutUrl
  lines(first: 100) {
    nodes {
      id
      quantity
      merchandise {
        ... on ProductVariant {
          id
          title
          price { amount currencyCode }
          product {
            title
            handle
            featuredImage { url altText }
          }
        }
      }
      cost {
        totalAmount { amount currencyCode }
      }
    }
  }
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
  }
`;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function normalizeCart(raw: Record<string, unknown>): CartData {
  const lines = (raw.lines as { nodes: unknown[] })?.nodes ?? [];
  return {
    id: raw.id as string,
    checkoutUrl: raw.checkoutUrl as string,
    lines: lines as CartLine[],
    cost: raw.cost as CartData['cost'],
  };
}

// ─── Mutations ────────────────────────────────────────────────────────────────

/** Create a new Shopify cart with optional initial lines */
export async function createCart(
  lines: { merchandiseId: string; quantity: number }[] = []
): Promise<CartData> {
  const mutation = `
    mutation CartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;

  const { data, errors } = await client.request(mutation, {
    variables: { input: { lines } },
  });

  if (errors) throw new Error('Failed to create cart');

  const result = data as { cartCreate: { cart: Record<string, unknown>; userErrors: { message: string }[] } };
  if (result.cartCreate.userErrors.length > 0) {
    throw new Error(result.cartCreate.userErrors[0].message);
  }

  return normalizeCart(result.cartCreate.cart);
}

/** Fetch an existing cart by ID */
export async function getCart(cartId: string): Promise<CartData | null> {
  const query = `
    query GetCart($cartId: ID!) {
      cart(id: $cartId) { ${CART_FIELDS} }
    }
  `;

  const { data, errors } = await client.request(query, {
    variables: { cartId },
  });

  if (errors) return null;

  const raw = (data as { cart: Record<string, unknown> | null })?.cart;
  return raw ? normalizeCart(raw) : null;
}

/** Add one or more lines to an existing cart */
export async function addCartLines(
  cartId: string,
  lines: { merchandiseId: string; quantity: number }[]
): Promise<CartData> {
  const mutation = `
    mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;

  const { data, errors } = await client.request(mutation, {
    variables: { cartId, lines },
  });

  if (errors) throw new Error('Failed to add to cart');

  const result = data as { cartLinesAdd: { cart: Record<string, unknown>; userErrors: { message: string }[] } };
  if (result.cartLinesAdd.userErrors.length > 0) {
    throw new Error(result.cartLinesAdd.userErrors[0].message);
  }

  return normalizeCart(result.cartLinesAdd.cart);
}

/** Update the quantity of a specific cart line */
export async function updateCartLines(
  cartId: string,
  lines: { id: string; quantity: number }[]
): Promise<CartData> {
  const mutation = `
    mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;

  const { data, errors } = await client.request(mutation, {
    variables: { cartId, lines },
  });

  if (errors) throw new Error('Failed to update cart');

  const result = data as { cartLinesUpdate: { cart: Record<string, unknown>; userErrors: { message: string }[] } };
  if (result.cartLinesUpdate.userErrors.length > 0) {
    throw new Error(result.cartLinesUpdate.userErrors[0].message);
  }

  return normalizeCart(result.cartLinesUpdate.cart);
}

/** Remove one or more lines from a cart */
export async function removeCartLines(
  cartId: string,
  lineIds: string[]
): Promise<CartData> {
  const mutation = `
    mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart { ${CART_FIELDS} }
        userErrors { field message }
      }
    }
  `;

  const { data, errors } = await client.request(mutation, {
    variables: { cartId, lineIds },
  });

  if (errors) throw new Error('Failed to remove from cart');

  const result = data as { cartLinesRemove: { cart: Record<string, unknown>; userErrors: { message: string }[] } };
  if (result.cartLinesRemove.userErrors.length > 0) {
    throw new Error(result.cartLinesRemove.userErrors[0].message);
  }

  return normalizeCart(result.cartLinesRemove.cart);
}
