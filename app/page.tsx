import Link from 'next/link';
import { site } from 'content/site';
import { Fade, Text } from './components/ui';
import { pageMetadata } from './lib/metadata';
import { formatDate, getSortedPosts } from './lib/posts';

export const metadata = pageMetadata({ path: '/' });

const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function Page() {
  const recent = getSortedPosts().slice(0, 3);

  return (
    <>
      <section aria-labelledby="name">
        <Fade>
          <h1
            id="name"
            className="text-5xl font-semibold tracking-tighter sm:text-7xl"
          >
            {site.name}
          </h1>
        </Fade>
        <Fade delay={150}>
          <p className="mt-8 max-w-3xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            {site.intro}
          </p>
        </Fade>
      </section>

      <Fade delay={300}>
        <section aria-labelledby="what-i-do" className="mt-28">
          <h2
            id="what-i-do"
            className="text-2xl font-semibold tracking-tight"
          >
            What I do
          </h2>
          <div className="mt-8 divide-y divide-line border-t border-line">
            {site.whatIDo.map((item) => (
              <div
                key={item.title}
                className="grid gap-2 py-8 sm:grid-cols-[15rem_1fr] sm:gap-10"
              >
                <h3 className="font-semibold">{item.title}</h3>
                <Text className="max-w-3xl">{item.text}</Text>
              </div>
            ))}
          </div>
        </section>
      </Fade>

      <Fade delay={450}>
        <section aria-labelledby="recent-writing" className="mt-28">
          <h2
            id="recent-writing"
            className="text-2xl font-semibold tracking-tight"
          >
            Recent writing
          </h2>
          <ul className="mt-8 space-y-5">
            {recent.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block"
                  {...newTab}
                >
                  <span className="text-lg font-medium leading-snug group-hover:text-accent">
                    {post.metadata.title}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {formatDate(post.metadata.publishedAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2">
            <Link href="/writing" className="link" {...newTab}>
              All writing
            </Link>
            <Link href="/projects" className="link" {...newTab}>
              Things I&rsquo;ve built
            </Link>
          </p>
        </section>
      </Fade>
    </>
  );
}
