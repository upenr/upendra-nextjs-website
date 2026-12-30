'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function NavLinks({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  const pathname = usePathname();

  // Essays live under /blog but belong to Writing.
  const isCurrent = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/writing') {
      return pathname.startsWith('/writing') || pathname.startsWith('/blog');
    }
    return pathname.startsWith(href);
  };

  return (
    <nav aria-label="Main">
      <ul className="flex items-center">
        {items.map(({ href, label }) => {
          const current = isCurrent(href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? 'page' : undefined}
                className={`block px-2 py-1.5 text-[0.95rem] transition-colors sm:px-3 ${
                  current
                    ? 'text-fg underline decoration-accent decoration-2 underline-offset-[0.45em]'
                    : 'text-muted hover:text-fg'
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
