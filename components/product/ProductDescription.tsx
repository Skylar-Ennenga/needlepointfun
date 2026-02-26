// ProductDescription — renders Shopify's descriptionHtml using @tailwindcss/typography.
// Server Component. The `prose` classes style the raw HTML output (ul, strong, a, etc.).

interface ProductDescriptionProps {
  descriptionHtml: string;
}

export function ProductDescription({ descriptionHtml }: ProductDescriptionProps) {
  if (!descriptionHtml) return null;

  return (
    <div
      className="prose prose-sm sm:prose-base max-w-none text-[var(--brand-muted)] prose-headings:text-[var(--brand-ink)] prose-a:text-[var(--brand-primary)] prose-strong:text-[var(--brand-ink)]"
      dangerouslySetInnerHTML={{ __html: descriptionHtml }}
    />
  );
}
