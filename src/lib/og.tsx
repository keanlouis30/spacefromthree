import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { REELS, reelCover } from '@/lib/reels';

export const OG_SIZE = { width: 1200, height: 630 };

async function cover(code: string) {
  const file = path.join(process.cwd(), 'public', reelCover(code));
  return `data:image/jpeg;base64,${(await readFile(file)).toString('base64')}`;
}

/* The picture shown when a link is shared: the wordmark, the line, and the three newest reels. */
export async function shareCard() {
  const covers = await Promise.all(REELS.slice(0, 3).map((r) => cover(r.code)));
  const ink = '#0f0f0c';
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f3efde', color: ink, border: `10px solid ${ink}` }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 640, padding: '48px 20px 44px 52px' }}>
          <div style={{ display: 'flex', fontSize: 68, fontWeight: 700, letterSpacing: -2, WebkitTextStroke: `3px ${ink}` }}>(sf3)</div>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 112, fontWeight: 700, lineHeight: 0.95, letterSpacing: -3, textTransform: 'uppercase', WebkitTextStroke: `4px ${ink}` }}>
            <div style={{ display: 'flex' }}>{'A '}<span style={{ color: '#0a6b3b', marginLeft: 22, WebkitTextStroke: '4px #0a6b3b' }}>third</span></div>
            <div style={{ display: 'flex' }}>space for</div>
            <div style={{ display: 'flex' }}>sports</div>
          </div>
          <div style={{ display: 'flex', fontSize: 28, color: '#4a473b' }}>Reels and stories on the UAAP and Gilas</div>
        </div>
        <div style={{ display: 'flex', position: 'relative', flex: 1 }}>
          {covers.map((src, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={i}
              src={src}
              alt=""
              width={252}
              height={448}
              style={{ position: 'absolute', left: 36 + i * 112, top: 62 + (i % 2) * 34, boxShadow: '0 20px 40px rgba(15,15,12,.35)', transform: `rotate(${(i - 1) * 6}deg)`, zIndex: 3 - i }}
            />
          ))}
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
