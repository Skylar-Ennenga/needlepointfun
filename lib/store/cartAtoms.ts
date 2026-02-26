// Jotai atoms for cart client-side state.
// cartIdAtom   — persisted to localStorage so the cart survives page refreshes.
// isCartOpenAtom — controls the cart drawer visibility.
// cartDataAtom  — populated by useCart hook with live Shopify cart data.
// cartItemCountAtom — derived from cartDataAtom for the navbar badge.

import { atom } from 'jotai';
import { atomWithStorage } from 'jotai/utils';

// ── Persisted cart ID ────────────────────────────────────────────────────────
// null means no cart has been created yet; a Shopify gid string means active cart.
export const cartIdAtom = atomWithStorage<string | null>('np_cart_id', null);

// ── Drawer open/close ────────────────────────────────────────────────────────
export const isCartOpenAtom = atom<boolean>(false);

// ── Cart data from Shopify (set by useCart hook) ─────────────────────────────
export interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    price: { amount: string; currencyCode: string };
    product: {
      title: string;
      handle: string;
      featuredImage: { url: string; altText: string | null } | null;
    };
  };
  cost: {
    totalAmount: { amount: string; currencyCode: string };
  };
}

export interface CartData {
  id: string;
  checkoutUrl: string;
  lines: CartLine[];
  cost: {
    subtotalAmount: { amount: string; currencyCode: string };
    totalAmount: { amount: string; currencyCode: string };
  };
}

export const cartDataAtom = atom<CartData | null>(null);

// ── Derived: total item count for the navbar badge ────────────────────────────
export const cartItemCountAtom = atom<number>((get) => {
  const cart = get(cartDataAtom);
  if (!cart) return 0;
  return cart.lines.reduce((sum, line) => sum + line.quantity, 0);
});
