import Link from 'next/link';
import { Logo } from './SiteHeader';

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
            <li><Link href="/stories">Stories</Link></li>
            <li><Link href="/#standings">Standings</Link></li>
            <li><Link href="/leagues">Fantasy draft</Link></li>
          </ul>
        </div>
        <div>
          <h3>Follow</h3>
          <ul>
            <li><a href="https://www.instagram.com/spacefromthree">Instagram @spacefromthree</a></li>
          </ul>
        </div>
        <div className="credit">Stats from uaap.livestats.ph and ncaa.livestats.ph.</div>
      </div>
    </footer>
  );
}
