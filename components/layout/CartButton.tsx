'use client';

// CartButton is isolated as a Client Component so NavbarShell can stay a Server Component.
// It reads from Jotai atoms for cart state — no prop drilling needed.

import { ShoppingBag } from 'lucide-react';
import { useAtom, useAtomValue } from 'jotai';
import { isCartOpenAtom, cartItemCountAtom } from '@/lib/store/cartAtoms';

export function CartButton() {
  const [, setIsOpen] = useAtom(isCartOpenAtom);
  const itemCount = useAtomValue(cartItemCountAtom);

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="relative p-2 text-[var(--brand-ink)] hover:text-[var(--brand-primary)] transition-colors"
      aria-label={`Open cart${itemCount > 0 ? ` (${itemCount} items)` : ''}`}
    >
      <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
      {itemCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--brand-primary)] text-white text-[9px] font-bold leading-none">
          {itemCount > 99 ? '99+' : itemCount}
        </span>
      )}
    </button>
  );
}
