import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';
import { listPosts } from '@/lib/blog';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Plain-language guides on air quality, AQI and weather.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndexPage() {
  const posts = listPosts();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Blog</h1>
      <Section>
        <ul className="divide-y divide-line">
          {posts.map((p) => (
            <li key={p.slug} className="py-4 first:pt-0 last:pb-0">
              <Link href={`/blog/${p.slug}`} className="text-lg font-semibold text-link hover:underline">{p.title}</Link>
              <p className="mt-1 text-sm text-muted">{p.description}</p>
              <p className="mt-1 text-xs text-muted">
                {new Date(p.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
