'use client';

// useCart — the single hook components use to interact with the cart.
// Reads cartIdAtom from Jotai (persisted to localStorage).
// Fetches live cart data from Shopify via React Query, writes to cartDataAtom.
// Exposes addToCart / removeFromCart / updateQuantity helpers.

import { useAtom, useSetAtom } from 'jotai';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  cartIdAtom,
  cartDataAtom,
  isCartOpenAtom,
  CartData,
} from '@/lib/store/cartAtoms';
import { useEffect } from 'react';

// ─── Fetchers (call our API routes) ──────────────────────────────────────────

async function fetchCart(cartId: string): Promise<CartData | null> {
  const res = await fetch(`/api/cart?cartId=${encodeURIComponent(cartId)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error('Failed to fetch cart');
  return res.json();
}

async function apiCreateCart(lines: { merchandiseId: string; quantity: number }[]): Promise<CartData> {
  const res = await fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lines }),
  });
  if (!res.ok) throw new Error('Failed to create cart');
  return res.json();
}

async function apiAddLines(cartId: string, lines: { merchandiseId: string; quantity: number }[]): Promise<CartData> {
  const res = await fetch('/api/cart/lines', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cartId, lines }),
  });
  if (!res.ok) throw new Error('Failed to add to cart');
  return res.json();
}

async function apiUpdateLines(cartId: string, lines: { id: string; quantity: number }[]): Promise<CartData> {
  const res = await fetch('/api/cart/lines', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cartId, lines }),
  });
  if (!res.ok) throw new Error('Failed to update cart');
  return res.json();
}

async function apiRemoveLines(cartId: string, lineIds: string[]): Promise<CartData> {
  const res = await fetch('/api/cart/lines', {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cartId, lineIds }),
  });
  if (!res.ok) throw new Error('Failed to remove from cart');
  return res.json();
}

// ─── Hook ─────────────────────────────────────────────────────────────────────

export function useCart() {
  const [cartId, setCartId] = useAtom(cartIdAtom);
  const setCartData = useSetAtom(cartDataAtom);
  const setIsOpen = useSetAtom(isCartOpenAtom);
  const queryClient = useQueryClient();

  // Fetch cart data whenever cartId changes
  const { data: cart, isLoading } = useQuery({
    queryKey: ['cart', cartId],
    queryFn: () => (cartId ? fetchCart(cartId) : null),
    enabled: !!cartId,
    staleTime: 30 * 1000,
  });

  // Keep cartDataAtom in sync with React Query cache
  useEffect(() => {
    setCartData(cart ?? null);
  }, [cart, setCartData]);

  const invalidateCart = () =>
    queryClient.invalidateQueries({ queryKey: ['cart', cartId] });

  // ── Add to cart ────────────────────────────────────────────────────────────
  const addMutation = useMutation({
    mutationFn: async (vars: { merchandiseId: string; quantity: number }) => {
      if (cartId) {
        return apiAddLines(cartId, [vars]);
      } else {
        const newCart = await apiCreateCart([vars]);
        setCartId(newCart.id);
        return newCart;
      }
    },
    onSuccess: (updatedCart) => {
      // If cart was just created, cartId is now set; update cache
      queryClient.setQueryData(['cart', updatedCart.id], updatedCart);
      setCartData(updatedCart);
      setIsOpen(true);
      toast.success('Added to cart!');
    },
    onError: () => {
      toast.error('Something went wrong. Please try again.');
    },
  });

  // ── Update quantity ────────────────────────────────────────────────────────
  const updateMutation = useMutation({
    mutationFn: ({ lineId, quantity }: { lineId: string; quantity: number }) => {
      if (!cartId) throw new Error('No cart');
      return apiUpdateLines(cartId, [{ id: lineId, quantity }]);
    },
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(['cart', cartId], updatedCart);
      setCartData(updatedCart);
    },
    onError: () => {
      toast.error('Failed to update quantity.');
      invalidateCart();
    },
  });

  // ── Remove from cart ───────────────────────────────────────────────────────
  const removeMutation = useMutation({
    mutationFn: (lineId: string) => {
      if (!cartId) throw new Error('No cart');
      return apiRemoveLines(cartId, [lineId]);
    },
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(['cart', cartId], updatedCart);
      setCartData(updatedCart);
    },
    onError: () => {
      toast.error('Failed to remove item.');
      invalidateCart();
    },
  });

  return {
    cart,
    cartId,
    isLoading,
    isUpdating:
      addMutation.isPending ||
      updateMutation.isPending ||
      removeMutation.isPending,
    addToCart: (merchandiseId: string, quantity = 1) =>
      addMutation.mutate({ merchandiseId, quantity }),
    updateQuantity: (lineId: string, quantity: number) =>
      updateMutation.mutate({ lineId, quantity }),
    removeFromCart: (lineId: string) => removeMutation.mutate(lineId),
  };
}
