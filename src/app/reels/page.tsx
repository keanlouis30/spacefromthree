import type { Metadata } from 'next';
import { ReelGrid } from '@/components/ReelGrid';
import { INSTAGRAM_URL, REELS } from '@/lib/reels';

export const metadata: Metadata = { title: 'Reels', description: 'Every Space From Three reel: UAAP recaps, previews, and Gilas breakdowns.' };

export default function ReelsPage() {
  return (
    <div className="page">
      <div className="wrap">
        <h1>Reels</h1>
        <p className="lede">Recaps, previews, and breakdowns, straight from <a href={INSTAGRAM_URL}>@spacefromthree</a>.</p>
        <ReelGrid reels={REELS} headingLevel={2} />
      </div>
    </div>
  );
}
