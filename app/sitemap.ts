import { getBlogPosts } from 'app/db/blog';
import { site } from 'content/site';

export default async function sitemap() {
  let blogs = getBlogPosts().map((post) => ({
    url: `${site.url}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));

  let routes = ['', '/projects', '/writing', '/about'].map((route) => ({
    url: `${site.url}${route}`,
    lastModified: new Date().toISOString().split('T')[0],
  }));

  return [...routes, ...blogs];
}
