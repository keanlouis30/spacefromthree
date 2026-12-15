'use client';

import { useEffect, useRef } from 'react';
import { Reel, reelUrl } from '@/lib/reels';

declare global {
  interface Window { instgrm?: { Embeds: { process: () => void } } }
}

const SCRIPT = 'https://www.instagram.com/embed.js';

/* Instagram swaps the blockquote for its player, so React must not own these nodes (hence innerHTML).
   Until then, or if the script is blocked, the blockquote is a poster that links to the reel. */
const placeholder = (r: Reel) =>
  `<blockquote class="instagram-media" data-instgrm-permalink="${reelUrl(r.code)}" data-instgrm-version="14">` +
  `<a class="reel-poster" href="${reelUrl(r.code)}" target="_blank" rel="noopener noreferrer">` +
  `<span class="play" aria-hidden="true"></span><span>Watch on Instagram</span></a></blockquote>`;

export function ReelGrid({ reels, headingLevel = 3 }: { reels: Reel[]; headingLevel?: 2 | 3 }) {
  const ref = useRef<HTMLDivElement>(null);
  const Heading = `h${headingLevel}` as 'h2' | 'h3';

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    /* Instagram's script is only fetched once the reels are close to the screen. */
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (window.instgrm) { window.instgrm.Embeds.process(); return; }
      if (document.querySelector(`script[src="${SCRIPT}"]`)) return;
      const s = document.createElement('script');
      s.src = SCRIPT;
      s.async = true;
      s.onload = () => window.instgrm?.Embeds.process();
      document.body.appendChild(s);
    }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [reels]);

  return (
    <div className="reel-grid" ref={ref}>
      {reels.map((r) => (
        <article className="reel" key={r.code}>
          <header>
            <span className="tag">{r.tag}</span>
            <Heading>{r.title}</Heading>
            <p>{r.blurb}</p>
          </header>
          <div className="reel-player" dangerouslySetInnerHTML={{ __html: placeholder(r) }} />
        </article>
      ))}
    </div>
  );
}
