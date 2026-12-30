import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CustomMDX } from 'app/components/mdx';
import { getBlogPosts } from 'app/db/blog';
import { site } from 'content/site';
import { Fade } from 'app/components/ui';
import { pageMetadata } from 'app/lib/metadata';
import { formatDate, readingMinutes } from 'app/lib/posts';

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}): Promise<Metadata | undefined> {
  let post = getBlogPosts().find((post) => post.slug === params.slug);
  if (!post) {
    return;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;

  return pageMetadata({
    title,
    description,
    path: `/blog/${post.slug}`,
    type: 'article',
    publishedTime,
    image: image ? `${site.url}${image}` : undefined,
  });
}

export default function Blog({ params }) {
  let post = getBlogPosts().find((post) => post.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <Fade as="article">
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${site.url}${post.metadata.image}`
              : `${site.url}/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `${site.url}/blog/${post.slug}`,
            author: {
              '@type': 'Person',
              name: site.name,
            },
          }),
        }}
      />
      <Link href="/writing" className="text-sm text-muted hover:text-fg">
        <span aria-hidden="true">← </span>Writing
      </Link>
      <h1 className="title mt-8 max-w-[40rem] font-serif text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
        {post.metadata.title}
      </h1>
      <p className="mt-4 text-sm text-muted">
        <time dateTime={post.metadata.publishedAt}>
          {formatDate(post.metadata.publishedAt)}
        </time>
        {' · '}
        {readingMinutes(post.content)} min read
      </p>
      <div className="prose prose-quoteless essay mt-10">
        <CustomMDX source={post.content} />
      </div>
    </Fade>
  );
}
