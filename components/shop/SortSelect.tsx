'use client';

// SortSelect — updates the /shop URL's ?sort= param on change.
// Uses router.push so the server component re-runs with the new sort key.

import { useRouter } from 'next/navigation';

const OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'title-asc', label: 'Name: A–Z' },
];

interface SortSelectProps {
  currentSort?: string;
}

export function SortSelect({ currentSort }: SortSelectProps) {
  const router = useRouter();

  function handleChange(value: string) {
    router.push(value === 'featured' ? '/shop' : `/shop?sort=${value}`);
  }

  return (
    <select
      value={currentSort ?? 'featured'}
      onChange={(e) => handleChange(e.target.value)}
      className="text-sm border border-[var(--brand-border)] rounded-md px-3 py-2 bg-white text-[var(--brand-ink)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)] cursor-pointer"
      aria-label="Sort products"
    >
      {OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
