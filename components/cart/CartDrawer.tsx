'use client';

// CartDrawer — full implementation lives here.
// Uses shadcn Sheet as the accessible slide-in panel; visual styling is custom.
// Reads from Jotai atoms; cart data populated by useCart hook.

import { useAtom } from 'jotai';
import { isCartOpenAtom, cartDataAtom } from '@/lib/store/cartAtoms';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { ShoppingBag, X } from 'lucide-react';
import { CartItem } from './CartItem';
import { useCart } from '@/lib/hooks/useCart';

export function CartDrawer() {
  const [isOpen, setIsOpen] = useAtom(isCartOpenAtom);
  const cartData = useAtom(cartDataAtom)[0];
  useCart(); // keeps cartDataAtom in sync

  const hasItems = cartData && cartData.lines.length > 0;
  const subtotal = cartData?.cost?.subtotalAmount;

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent
        side="right"
        className="flex flex-col w-full sm:max-w-md p-0 bg-white border-l border-[var(--brand-border)]"
      >
        {/* Header */}
        <SheetHeader className="flex flex-row items-center justify-between px-6 py-4 border-b border-[var(--brand-border)]">
          <SheetTitle className="text-base font-semibold text-[var(--brand-ink)] tracking-wide">
            Your Cart
            {cartData && cartData.lines.length > 0 && (
              <span className="ml-2 text-sm font-normal text-[var(--brand-muted)]">
                ({cartData.lines.reduce((s, l) => s + l.quantity, 0)} items)
              </span>
            )}
          </SheetTitle>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded-md text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </SheetHeader>

        {/* Cart items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {!hasItems ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <ShoppingBag className="h-12 w-12 text-[var(--brand-muted)]" strokeWidth={1} />
              <p className="text-[var(--brand-muted)] text-sm">Your cart is empty</p>
              <button
                onClick={() => setIsOpen(false)}
                className="text-sm font-medium text-[var(--brand-primary)] underline-offset-2 hover:underline"
              >
                Continue shopping
              </button>
            </div>
          ) : (
            <ul className="space-y-4 divide-y divide-[var(--brand-border)]">
              {cartData.lines.map((line) => (
                <li key={line.id} className="pt-4 first:pt-0">
                  <CartItem line={line} />
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer — subtotal + checkout */}
        {hasItems && (
          <div className="border-t border-[var(--brand-border)] px-6 py-6 space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--brand-muted)]">Subtotal</span>
              <span className="font-semibold text-[var(--brand-ink)]">
                {subtotal
                  ? new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: subtotal.currencyCode,
                    }).format(parseFloat(subtotal.amount))
                  : '—'}
              </span>
            </div>
            <p className="text-xs text-[var(--brand-muted)]">
              Shipping and taxes calculated at checkout.
            </p>
            <a
              href={cartData.checkoutUrl}
              className="block w-full rounded-md bg-[var(--brand-primary)] px-6 py-3 text-center text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Go to Checkout
            </a>
            <button
              onClick={() => setIsOpen(false)}
              className="block w-full text-center text-sm text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
