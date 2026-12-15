import type { Metadata } from 'next';
import Link from 'next/link';
import { STORIES } from '@/lib/stories';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Stories', description: 'Recaps, previews, and features on UAAP, NCAA, and the national team. Written by Space From Three.', path: '/stories' });

export default function StoriesPage() {
  return (
    <div className="page">
      <div className="wrap">
        <h1>Stories</h1>
        <p className="lede">Recaps, previews, and features on UAAP, NCAA, and the national team. Written by Space From Three.</p>
        <div className="story-index">
          {STORIES.map((s) => (
            <Link key={s.slug} className="story-row" href={`/stories/${s.slug}`}>
              <span className="k">{s.tag}</span>
              <h2>{s.title}</h2>
              <p>{s.blurb}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
