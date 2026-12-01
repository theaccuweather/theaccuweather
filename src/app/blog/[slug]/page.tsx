import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Section from '@/components/Section';
import { getPost, listPosts, type BlogBlock } from '@/lib/blog';

type Props = { params: Promise<{ slug: string }> };

// All posts are known at build time: no per-request rendering, no ISR writes.
export function generateStaticParams() {
  return listPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: 'Post not found' };
  return { title: post.title, description: post.description, alternates: { canonical: `/blog/${post.slug}` } };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="space-y-4">
      <p className="text-sm"><Link href="/blog" className="text-link hover:underline">&larr; Blog</Link></p>
      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{post.title}</h1>
      <p className="text-xs text-muted">
        {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
      </p>
      <Section>
        <div className="space-y-4 text-sm leading-relaxed">
          {post.body.map((block: BlogBlock, i) =>
            typeof block === 'string'
              ? <p key={i}>{block}</p>
              : <h2 key={i} className="text-base font-semibold tracking-tight sm:text-lg">{block.heading}</h2>,
          )}
        </div>
      </Section>
    </div>
  );
}
