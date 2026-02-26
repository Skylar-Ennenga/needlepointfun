// Announcement banner — scrolling marquee at the very top of every page.
// Copy can be swapped here; speed is controlled by the `animate-marquee` keyframe in globals.css.

export function AnnouncementBanner() {
  const items = [
    'Free shipping on orders over $75',
    '✳',
    'Needlepoint with sass',
    '✳',
    'New canvases dropping every Friday',
    '✳',
    'The hobby you never knew you needed',
    '✳',
    'Free shipping on orders over $75',
    '✳',
    'Needlepoint with sass',
    '✳',
    'New canvases dropping every Friday',
    '✳',
    'The hobby you never knew you needed',
    '✳',
  ];

  return (
    <div
      className="w-full overflow-hidden bg-[var(--brand-primary)] text-white py-2 text-xs font-medium tracking-widest uppercase"
      aria-label="Site announcements"
    >
      {/* Duplicate the list so the loop is seamless */}
      <div className="flex whitespace-nowrap animate-marquee">
        {items.map((item, i) => (
          <span key={i} className="mx-6">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
