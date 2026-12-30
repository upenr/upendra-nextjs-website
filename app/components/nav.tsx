import Link from 'next/link';
import { site } from 'content/site';
import { NavLinks } from './nav-links';
import { ThemeToggle } from './theme-toggle';

export function Navbar() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pb-16 pt-8 sm:pb-24">
      <Link
        href="/"
        className="text-lg font-semibold tracking-tight text-fg"
        aria-label={`${site.name}, home`}
      >
        {site.name}
      </Link>
      <div className="flex items-center gap-1 sm:gap-3">
        <NavLinks items={site.nav} />
        <ThemeToggle />
      </div>
    </header>
  );
}
