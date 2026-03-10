'use client';

// SearchInput — submits the form by pushing to /search?q=...
// Controlled input so the value stays in sync when navigating back.

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

interface SearchInputProps {
  initialValue?: string;
}

export function SearchInput({ initialValue = '' }: SearchInputProps) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) {
      router.push(`/search?q=${encodeURIComponent(trimmed)}`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="relative max-w-xl">
      <input
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search canvases, accessories..."
        className="w-full rounded-md border border-[var(--brand-border)] bg-white px-4 py-3 pr-12 text-sm text-[var(--brand-ink)] placeholder:text-[var(--brand-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--brand-primary)]"
        autoFocus
      />
      <button
        type="submit"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--brand-muted)] hover:text-[var(--brand-ink)] transition-colors"
        aria-label="Search"
      >
        <Search className="h-5 w-5" strokeWidth={1.5} />
      </button>
    </form>
  );
}
