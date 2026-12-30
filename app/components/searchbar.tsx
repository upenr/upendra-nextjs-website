'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('query') || '');

  useEffect(() => {
    setQuery(searchParams.get('query') || '');
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    router.push(q ? `/writing?query=${encodeURIComponent(q)}` : '/writing');
  };

  return (
    <form onSubmit={handleSearch} role="search" className="flex items-center gap-2">
      <label htmlFor="writing-search" className="sr-only">
        Search writing
      </label>
      <input
        type="search"
        id="writing-search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={'Search writing (AND, OR, "quotes")'}
        className="w-full rounded-md border border-line bg-transparent px-4 py-2 text-[0.95rem] placeholder:text-muted focus:border-accent"
      />
      <button
        type="submit"
        className="shrink-0 rounded-md border border-line px-4 py-2 text-[0.95rem] transition-colors hover:border-accent hover:text-accent"
      >
        Search
      </button>
    </form>
  );
}
