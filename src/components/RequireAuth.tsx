'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth';

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, ready } = useAuth();
  if (!ready) return <div className="page"><div className="wrap"><p className="lede" role="status">Loading&hellip;</p></div></div>;
  if (!user) {
    return (
      <div className="page">
        <div className="wrap">
          <h1>Sign in to draft</h1>
          <p className="lede">Leagues are tied to your Google account so your barkada can find you.</p>
          <div className="cta-row" style={{ marginTop: 28 }}>
            <Link className="btn green" href="/sign-in">Sign in with Google</Link>
            <Link className="btn line" href="/stories">Read the stories first</Link>
          </div>
        </div>
      </div>
    );
  }
  return <>{children}</>;
}
