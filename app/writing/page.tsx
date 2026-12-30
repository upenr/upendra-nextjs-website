import { Suspense } from 'react';
import { site } from 'content/site';
import { Fade, PageTitle } from '../components/ui';
import { pageMetadata } from '../lib/metadata';
import { formatDate, getSortedPosts, readingMinutes } from '../lib/posts';
import { PostItems, SearchableWriting } from './searchable-writing';

export const metadata = pageMetadata({
  title: 'Writing',
  description:
    'Essays and notes by Upendra Rajan on Warren Buffett, Charlie Munger, investing and technology.',
  path: '/writing',
});

export default function WritingPage() {
  // Only light data goes to the browser; the essay text stays on the server.
  const posts = getSortedPosts().map((post) => ({
    slug: post.slug,
    title: post.metadata.title,
    summary: post.metadata.summary,
    publishedAt: post.metadata.publishedAt,
    dateLabel: formatDate(post.metadata.publishedAt),
    minutes: readingMinutes(post.content),
  }));

  return (
    <>
      <Fade>
        <PageTitle>Writing</PageTitle>
      </Fade>

      <Fade delay={150} className="mt-16">
        {/* The full list renders on the server; search takes over in the browser. */}
        <Suspense fallback={<PostItems posts={posts} />}>
          <SearchableWriting posts={posts} />
        </Suspense>

        <p className="mt-10">
          <a
            href={site.links.substack}
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Subscribe to new writings by email
          </a>
        </p>
      </Fade>
    </>
  );
}
