'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { RequireAuth } from './RequireAuth';
import { DraftRoom } from './DraftRoom';
import { LEAGUES } from '@/lib/data';
import { League, findLeague, saveLeague, startDraft } from '@/lib/draft';

function Lobby({ league, onStart }: { league: League; onStart: () => void }) {
  const [copied, setCopied] = useState(false);
  const L = LEAGUES[league.league];
  return (
    <div className="page">
      <div className="wrap">
        <p className="crumbs"><Link href="/leagues">My leagues</Link> / {L.label} {L.season}</p>
        <h1>{league.name}</h1>
        <p className="lede">Snake draft &middot; 8 rounds &middot; {league.pickSeconds}-second clock. Draft order is randomized when you start.</p>
        <div className="lobby">
          <section aria-labelledby="teams-h">
            <h2 id="teams-h">Teams ({league.teamCount})</h2>
            <ul className="teamlist">
              {league.teams.map((t) => (
                <li key={t.id}>
                  <span>{t.name}</span>
                  <small>{t.isUser ? 'You' : 'Sample team (open seat)'}</small>
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="inv-h">
            <h2 id="inv-h">Invite your barkada</h2>
            <div className="invite">
              <code aria-label="Invite code">{league.inviteCode}</code>
              <button
                type="button"
                className="btn line sm"
                onClick={async () => {
                  try { await navigator.clipboard.writeText(league.inviteCode); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
                }}
              >
                {copied ? 'Copied' : 'Copy code'}
              </button>
            </div>
            <p className="notice">Demo build: invites are not live yet. Sample teams draft for the empty seats. Real invites arrive with the Supabase connection.</p>
            <div className="cta-row" style={{ marginTop: 28 }}>
              <button type="button" className="btn green" onClick={onStart}>Start the draft</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function View({ id }: { id: string }) {
  const [league, setLeague] = useState<League | null | undefined>(undefined);

  useEffect(() => { setLeague(findLeague(id) ?? null); }, [id]);

  if (league === undefined) return <div className="page"><div className="wrap"><p className="lede" role="status">Loading league&hellip;</p></div></div>;
  if (league === null) {
    return (
      <div className="page">
        <div className="wrap">
          <h1>League not found</h1>
          <p className="lede">This league isn&rsquo;t saved in this browser. Demo leagues live on the device that created them.</p>
          <div className="cta-row" style={{ marginTop: 24 }}>
            <Link className="btn green" href="/leagues/new">Start a league</Link>
            <Link className="btn line" href="/leagues">My leagues</Link>
          </div>
        </div>
      </div>
    );
  }
  if (league.status === 'lobby') {
    return <Lobby league={league} onStart={() => { const next = startDraft(league); saveLeague(next); setLeague(next); }} />;
  }
  return <DraftRoom initial={league} onReset={() => { const next: League = { ...league, status: 'lobby', picks: [], queue: [] }; saveLeague(next); setLeague(next); }} />;
}

export function LeagueView({ id }: { id: string }) {
  return <RequireAuth><View id={id} /></RequireAuth>;
}
