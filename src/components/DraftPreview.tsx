'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { LEAGUES, LEAGUE_KEYS, LeagueKey, getPool } from '@/lib/data';
import { SLOT_LABELS } from '@/lib/draft';

const TEAMS = ['Third Space FC', 'Rebound Szn', 'Dos Por Tres'];

/* Landing-page preview of the draft room. The real one lives at /leagues/[id]. */
export function DraftPreview() {
  const [league, setLeague] = useState<LeagueKey>('uaap');
  const [left, setLeft] = useState(47);

  useEffect(() => {
    const t = setInterval(() => setLeft((s) => (s <= 0 ? 60 : s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const L = LEAGUES[league];
  const pool = getPool(league).slice(0, 7);
  const clock = `0:${String(left).padStart(2, '0')}`;

  return (
    <section className="draft on-ink" id="draft" aria-labelledby="draft-h">
      <div className="wrap">
        <h2 id="draft-h">You&rsquo;re on the <span>clock.</span></h2>
        <div className="dtop">
          <p>Draft real {L.label} players on real box scores. Private leagues, snake order, one minute a pick.</p>
          <div className="picker" role="group" aria-label="League">
            {LEAGUE_KEYS.map((k) => (
              <button key={k} type="button" className={league === k ? 'is-on' : ''} aria-pressed={league === k} onClick={() => setLeague(k)}>
                {LEAGUES[k].label}
              </button>
            ))}
          </div>
        </div>
        <div className="room" aria-label="Draft room preview">
          <div className="room-head">
            <div className="otc">On the clock &middot; Rebound Szn &middot; Pick 1.04</div>
            <div className={`clock${left <= 10 ? ' is-low' : ''}`} aria-label="Pick timer">{clock}</div>
          </div>
          <ul className="tick" aria-label="Latest picks">
            {pool.slice(0, 3).map((p, i) => (
              <li key={p.id}><em>1.0{i + 1}</em><b>{p.name}</b><span>{TEAMS[i]}</span></li>
            ))}
          </ul>
          <div className="pool-wrap">
            <table className="pool">
              <thead>
                <tr><th></th><th>Player &middot; {L.season}</th><th>PPG</th><th>RPG</th><th>APG</th><th>FP</th><th></th></tr>
              </thead>
              <tbody>
                {pool.map((p, i) => (
                  <tr key={p.id} className={i < 3 ? 'is-gone' : ''}>
                    <td className="c-rank">{i + 1}</td>
                    <td className="c-name"><b>{p.name}</b><span>{p.school} &middot; {p.pos}</span></td>
                    <td>{p.ppg.toFixed(1)}</td><td>{p.rpg.toFixed(1)}</td><td>{p.apg.toFixed(1)}</td>
                    <td className="c-fp">{p.fp.toFixed(1)}</td>
                    <td className="c-act">
                      {i < 3 ? <span className="gone">1.0{i + 1}</span> : <Link className="draft-btn" href="/leagues/new" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>Draft</Link>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <aside className="mine">
            <h3>My team</h3>
            <ul className="ros">
              {SLOT_LABELS.map((s, i) => (<li key={i}><i>{s}</i><span className="empty">Open</span></li>))}
            </ul>
          </aside>
        </div>
        <div className="cta-row">
          <Link className="btn" href="/leagues/new">Start a league</Link>
          <Link className="btn line" href="/leagues">Join with a code</Link>
        </div>
        <p className="sample">Sample players and stats. The real feed syncs from livestats.ph.</p>
      </div>
    </section>
  );
}
