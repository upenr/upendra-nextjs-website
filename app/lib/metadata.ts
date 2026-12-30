import type { Metadata } from 'next';
import { site } from 'content/site';

/**
 * Title, description and Open Graph / Twitter tags for a page.
 * `path` is the page's URL path, e.g. "/projects".
 */
export function pageMetadata({
  title,
  description = site.description,
  path,
  type = 'website',
  publishedTime,
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  type?: 'website' | 'article';
  publishedTime?: string;
  image?: string;
}): Metadata {
  const url = `${site.url}${path && path !== '/' ? path : ''}`;
  const ogTitle = title ? `${title} | ${site.name}` : site.name;
  const ogImage =
    image ?? `${site.url}/og?title=${encodeURIComponent(title ?? site.name)}`;

  return {
    ...(title ? { title } : {}),
    description,
    // Only set a canonical URL on pages that say which one they are.
    ...(path ? { alternates: { canonical: url } } : {}),
    openGraph: {
      title: ogTitle,
      description,
      url,
      siteName: site.name,
      locale: 'en_US',
      type,
      ...(publishedTime ? { publishedTime } : {}),
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description,
      images: [ogImage],
    },
  };
}
