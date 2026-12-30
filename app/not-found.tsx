import Link from 'next/link';

export default function NotFound() {
  return (
    <section>
      <h1 className="text-4xl font-semibold tracking-tight">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-6">
        If you expected to find something here, head back{' '}
        <Link href="/" className="link">
          home
        </Link>
        .
      </p>
    </section>
  );
}
