'use client';

import Image from 'next/image';
import { Minus, Plus, X } from 'lucide-react';
import { CartLine } from '@/lib/store/cartAtoms';
import { useCart } from '@/lib/hooks/useCart';

interface CartItemProps {
  line: CartLine;
}

export function CartItem({ line }: CartItemProps) {
  const { updateQuantity, removeFromCart, isUpdating } = useCart();

  const { merchandise, quantity, cost } = line;
  const product = merchandise.product;
  const image = product.featuredImage;
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: cost.totalAmount.currencyCode,
  }).format(parseFloat(cost.totalAmount.amount));

  return (
    <div className="flex gap-4 items-start">
      {/* Product image */}
      <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md border border-[var(--brand-border)] bg-[var(--brand-surface)]">
        {image ? (
          <Image
            src={image.url}
            alt={image.altText || product.title}
            fill
            className="object-cover"
            sizes="80px"
          />
        ) : (
          <div className="h-full w-full bg-[var(--brand-surface)]" />
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-medium text-[var(--brand-ink)] truncate">
              {product.title}
            </p>
            {merchandise.title !== 'Default Title' && (
              <p className="text-xs text-[var(--brand-muted)] mt-0.5">
                {merchandise.title}
              </p>
            )}
          </div>
          <button
            onClick={() => removeFromCart(line.id)}
            disabled={isUpdating}
            className="flex-shrink-0 p-0.5 text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors disabled:opacity-40"
            aria-label={`Remove ${product.title}`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-1">
          {/* Quantity stepper */}
          <div className="flex items-center border border-[var(--brand-border)] rounded-md">
            <button
              onClick={() =>
                quantity > 1
                  ? updateQuantity(line.id, quantity - 1)
                  : removeFromCart(line.id)
              }
              disabled={isUpdating}
              className="px-2 py-1 text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="px-3 text-sm font-medium text-[var(--brand-ink)] min-w-[2rem] text-center">
              {quantity}
            </span>
            <button
              onClick={() => updateQuantity(line.id, quantity + 1)}
              disabled={isUpdating}
              className="px-2 py-1 text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors disabled:opacity-40"
              aria-label="Increase quantity"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>

          {/* Line total */}
          <span className="text-sm font-semibold text-[var(--brand-ink)]">{price}</span>
        </div>
      </div>
    </div>
  );
}
