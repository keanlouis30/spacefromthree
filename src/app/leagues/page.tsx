'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { RequireAuth } from '@/components/RequireAuth';
import { LEAGUES } from '@/lib/data';
import { League, deleteLeague, loadLeagues } from '@/lib/draft';

const STATUS = { lobby: 'Waiting to draft', drafting: 'Draft in progress', done: 'Draft complete' } as const;

function Leagues() {
  const [leagues, setLeagues] = useState<League[] | null>(null);
  useEffect(() => { setLeagues(loadLeagues()); }, []);

  return (
    <div className="page">
      <div className="wrap">
        <h1>My leagues</h1>
        <p className="lede">Pick a league and draft with your barkada, or start a new one.</p>
        <div className="cta-row" style={{ marginTop: 24 }}>
          <Link className="btn green" href="/leagues/new">Start a league</Link>
        </div>
        {leagues && leagues.length === 0 && (
          <div className="empty-state">
            <h2>No leagues yet</h2>
            <p>Create one, choose UAAP or NCAA, and invite your friends with a code. You can try it solo against sample teams first.</p>
            <Link className="btn ink" href="/leagues/new">Create your first league</Link>
          </div>
        )}
        {leagues && leagues.length > 0 && (
          <ul className="league-list">
            {leagues.map((l) => (
              <li key={l.id}>
                <div>
                  <h2>{l.name}</h2>
                  <p>{LEAGUES[l.league].label} {LEAGUES[l.league].season} &middot; {l.teamCount} teams &middot; {STATUS[l.status]} &middot; {l.picks.length}/{l.teamCount * 8} picks</p>
                </div>
                <div className="cta-row">
                  <Link className="btn ink sm" href={`/leagues/${l.id}`}>{l.status === 'lobby' ? 'Open lobby' : l.status === 'drafting' ? 'Rejoin draft' : 'View results'}</Link>
                  <button className="btn line sm" type="button" onClick={() => { if (confirm(`Delete “${l.name}”? This can’t be undone.`)) { deleteLeague(l.id); setLeagues(loadLeagues()); } }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function LeaguesPage() {
  return <RequireAuth><Leagues /></RequireAuth>;
}
