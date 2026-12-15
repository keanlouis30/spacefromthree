import Link from 'next/link';
import { INSTAGRAM_URL } from '@/lib/reels';
import { SchoolPicker } from './SchoolPicker';

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Space From Three home">
      <b>(sf3)</b>
      <span><small>SPACE FROM 3</small></span>
    </Link>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Logo />
        <nav aria-label="Main">
          <ul>
            <li><Link href="/reels">Reels</Link></li>
            <li><Link href="/stories">Stories</Link></li>
            <li><Link href="/#index">Index</Link></li>
          </ul>
        </nav>
        <div className="bar-end">
          <SchoolPicker />
          <a className="btn line bar-cta" href={INSTAGRAM_URL}>Follow<span className="long">&nbsp;on Instagram</span></a>
        </div>
      </div>
    </header>
  );
}
