'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth';

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="Space From Three home">
      <b>(sf3)</b>
      <span><small>SPACE FROM 3</small></span>
    </Link>
  );
}

export function SiteHeader() {
  const { user, ready, signOut } = useAuth();
  return (
    <header className="site-header">
      <div className="wrap bar">
        <Logo />
        <nav aria-label="Main">
          <ul>
            <li><Link href="/stories">Stories</Link></li>
            <li><Link href="/#standings">Standings</Link></li>
            <li><Link href="/leagues">Fantasy</Link></li>
          </ul>
        </nav>
        <div className="bar-actions">
          {ready && user ? (
            <>
              <Link className="btn line" href="/leagues">My leagues</Link>
              <button className="btn line" type="button" onClick={signOut}>Sign out</button>
            </>
          ) : (
            <Link className="btn line" href="/sign-in">Sign in<span className="long">&nbsp;with Google</span></Link>
          )}
        </div>
      </div>
    </header>
  );
}
