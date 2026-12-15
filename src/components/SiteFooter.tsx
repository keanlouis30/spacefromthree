import Link from 'next/link';
import { Logo } from './SiteHeader';
import { INSTAGRAM_URL } from '@/lib/reels';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <div>
          <Logo />
          <p>A carefully crafted third space for sports.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <ul>
            <li><Link href="/reels">Reels</Link></li>
            <li><Link href="/stories">Stories</Link></li>
          </ul>
        </div>
        <div>
          <h3>Follow</h3>
          <ul>
            <li><a href={INSTAGRAM_URL}>Instagram @spacefromthree</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
