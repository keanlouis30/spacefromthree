import type { Metadata } from 'next';
import { ReelIndex } from '@/components/ReelIndex';
import { Showcase } from '@/components/Showcase';
import { SITE_DESCRIPTION, pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ description: SITE_DESCRIPTION, path: '/' });

export default function Home() {
  return (
    <>
      {/* the brackets part to reveal the page, without costing any scroll */}
      <div className="opener" aria-hidden="true"><b>(</b><b>)</b></div>
      <Showcase />
      <ReelIndex />
    </>
  );
}
