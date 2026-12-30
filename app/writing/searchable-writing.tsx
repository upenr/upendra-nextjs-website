'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import SearchBar from 'app/components/searchbar';

export type PostSummary = {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  dateLabel: string;
  minutes: number;
};

/**
 * Same rules as the old blog search: "a or b" matches either side, "a and b"
 * needs both, and "quoted phrases" must appear exactly. Searches title and summary.
 */
function matches(post: PostSummary, searchQuery: string) {
  const text = `${post.title} ${post.summary}`.toLowerCase();

  return searchQuery
    .toLowerCase()
    .split(' or ')
    .some((orQuery) => {
      const phrases = orQuery.match(/"([^"]*)"/g) ?? [];
      if (!phrases.every((p) => text.includes(p.replace(/"/g, '')))) {
        return false;
      }
      const rest = orQuery.replace(/"([^"]*)"/g, '').trim();
      return rest
        .split(' and ')
        .every((term) =>
          term
            .trim()
            .split(' ')
            .every((word) => text.includes(word))
        );
    });
}

/** Plain list of essays. Also used as the server-rendered fallback. */
export function PostItems({ posts }: { posts: PostSummary[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/blog/${post.slug}`}
            className="group block py-8"
            target="_blank" rel="noopener noreferrer"
          >
            <h2 className="text-xl font-semibold leading-snug tracking-tight group-hover:text-accent sm:text-2xl">
              {post.title}
            </h2>
            <p className="mt-2 text-sm text-muted">
              <time dateTime={post.publishedAt}>{post.dateLabel}</time>
              {' · '}
              {post.minutes} min read
            </p>
            <p className="mt-3 max-w-3xl text-muted">{post.summary}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function SearchableWriting({ posts }: { posts: PostSummary[] }) {
  const query = (useSearchParams().get('query') ?? '').trim();
  const results = query ? posts.filter((p) => matches(p, query)) : posts;

  return (
    <>
      <SearchBar />
      {query && (
        <p className="mt-4 text-sm text-muted" role="status">
          {results.length} result{results.length !== 1 ? 's' : ''} for {query}.{' '}
          <Link href="/writing" className="link">
            Show all
          </Link>
        </p>
      )}
      <div className="mt-8">
        {results.length === 0 ? (
          <p className="text-muted">No results found.</p>
        ) : (
          <PostItems posts={results} />
        )}
      </div>
    </>
  );
}
