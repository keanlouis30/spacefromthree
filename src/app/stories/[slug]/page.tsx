import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { STORIES, storyBySlug } from '@/lib/stories';
import { SITE_DESCRIPTION, pageMeta } from '@/lib/seo';

export function generateStaticParams() {
  return STORIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = storyBySlug(slug);
  return pageMeta({ title: s?.title ?? 'Story', description: s?.blurb ?? SITE_DESCRIPTION, path: `/stories/${slug}`, article: true });
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = storyBySlug(slug);
  if (!story) notFound();
  return (
    <div className="page">
      <div className="wrap">
        <article className="article">
          <div className="meta">{story.tag}</div>
          <h1>{story.title}</h1>
          <div className="by">By Space From Three</div>
          <div className="body">
            {story.body.map((p, i) => (<p key={i}>{p}</p>))}
          </div>
          <div className="cta">
            <Link className="btn green" href="/reels">Watch the reels</Link>
            <Link className="btn line" href="/stories">More stories</Link>
          </div>
        </article>
      </div>
    </div>
  );
}
