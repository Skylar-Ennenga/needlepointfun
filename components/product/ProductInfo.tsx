'use client';

// ProductInfo — right column of the product detail page.
// Handles variant selection, quantity, and Add to Cart.

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { ShopifyProductDetail } from '@/lib/shopify';
import { useCart } from '@/lib/hooks/useCart';
import { cn } from '@/lib/utils';

interface ProductInfoProps {
  product: ShopifyProductDetail;
}

function formatPrice(amount: string, currency: string) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(parseFloat(amount));
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { addToCart, isUpdating } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>(
    () =>
      Object.fromEntries(
        product.options.map((opt) => [opt.name, opt.values[0]])
      )
  );

  // Find the variant that matches the currently selected options
  const selectedVariant = product.variants.nodes.find((v) =>
    v.selectedOptions.every(
      (opt) => selectedOptions[opt.name] === opt.value
    )
  ) ?? product.variants.nodes[0];

  const isAvailable = selectedVariant?.availableForSale ?? false;
  const price = selectedVariant?.price ?? product.priceRange.minVariantPrice;
  const compareAtPrice = selectedVariant?.compareAtPrice;
  const isOnSale =
    compareAtPrice && parseFloat(compareAtPrice.amount) > parseFloat(price.amount);

  function handleOptionChange(optionName: string, value: string) {
    setSelectedOptions((prev) => ({ ...prev, [optionName]: value }));
  }

  function handleAddToCart() {
    if (!selectedVariant || !isAvailable) return;
    addToCart(selectedVariant.id, quantity);
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Vendor */}
      {product.vendor && (
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--brand-muted)]">
          {product.vendor}
        </p>
      )}

      {/* Title */}
      <h1 className="text-2xl sm:text-3xl font-bold text-[var(--brand-ink)] leading-tight">
        {product.title}
      </h1>

      {/* Price */}
      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-semibold text-[var(--brand-ink)]">
          {formatPrice(price.amount, price.currencyCode)}
        </span>
        {isOnSale && compareAtPrice && (
          <span className="text-base text-[var(--brand-muted)] line-through">
            {formatPrice(compareAtPrice.amount, compareAtPrice.currencyCode)}
          </span>
        )}
        {isOnSale && (
          <span className="rounded-full bg-[var(--brand-accent)] px-2 py-0.5 text-xs font-semibold text-white">
            Sale
          </span>
        )}
      </div>

      {/* Variant options */}
      {product.options
        .filter((opt) => !(opt.values.length === 1 && opt.values[0] === 'Default Title'))
        .map((option) => (
          <div key={option.id} className="flex flex-col gap-2">
            <p className="text-sm font-semibold text-[var(--brand-ink)]">
              {option.name}:{' '}
              <span className="font-normal text-[var(--brand-muted)]">
                {selectedOptions[option.name]}
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => {
                const isSelected = selectedOptions[option.name] === value;
                // Check if this combination is available for sale
                const testVariant = product.variants.nodes.find((v) =>
                  v.selectedOptions.every((opt) =>
                    opt.name === option.name
                      ? opt.value === value
                      : selectedOptions[opt.name] === opt.value
                  )
                );
                const available = testVariant?.availableForSale ?? false;

                return (
                  <button
                    key={value}
                    onClick={() => handleOptionChange(option.name, value)}
                    disabled={!available}
                    className={cn(
                      'rounded-md border px-4 py-2 text-sm font-medium transition-colors',
                      isSelected
                        ? 'border-[var(--brand-primary)] bg-[var(--brand-primary)] text-white'
                        : available
                        ? 'border-[var(--brand-border)] text-[var(--brand-ink)] hover:border-[var(--brand-primary)]'
                        : 'border-[var(--brand-border)] text-[var(--brand-muted)] opacity-40 cursor-not-allowed line-through'
                    )}
                  >
                    {value}
                  </button>
                );
              })}
            </div>
          </div>
        ))}

      {/* Quantity + Add to Cart */}
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Quantity stepper */}
        <div className="flex items-center border border-[var(--brand-border)] rounded-md w-fit">
          <button
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="px-3 py-2.5 text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="px-4 text-sm font-medium text-[var(--brand-ink)] min-w-[3rem] text-center">
            {quantity}
          </span>
          <button
            onClick={() => setQuantity((q) => q + 1)}
            className="px-3 py-2.5 text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          disabled={!isAvailable || isUpdating}
          className={cn(
            'flex-1 rounded-md px-8 py-3 text-sm font-semibold transition-opacity',
            isAvailable
              ? 'bg-[var(--brand-primary)] text-white hover:opacity-90 disabled:opacity-60'
              : 'bg-[var(--brand-muted)] text-white cursor-not-allowed'
          )}
        >
          {isUpdating
            ? 'Adding…'
            : isAvailable
            ? 'Add to Cart'
            : 'Sold Out'}
        </button>
      </div>

      {/* Tags */}
      {product.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-2">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-[var(--brand-border)] px-3 py-1 text-xs text-[var(--brand-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
