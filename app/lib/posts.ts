import { getBlogPosts } from 'app/db/blog';

/** All essays, newest first. */
export function getSortedPosts() {
  return getBlogPosts().sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).getTime() -
      new Date(a.metadata.publishedAt).getTime()
  );
}

/** "May 5, 2024". Dates without a time are read as local, not UTC. */
export function formatDate(date: string) {
  const d = new Date(date.includes('T') ? date : `${date}T00:00:00`);
  return d.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function readingMinutes(content: string) {
  const words = content.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}
