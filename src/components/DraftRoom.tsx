'use client';

import Link from 'next/link';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LEAGUES, Player, Pos, getPool, playerById } from '@/lib/data';
import {
  League, ROUNDS, chooseFor, makePick, onTheClock, pickLabel, pickedIds, rosterSlots, saveLeague, teamPlayers,
} from '@/lib/draft';

type PosFilter = 'ALL' | Pos;

export function DraftRoom({ initial, onReset }: { initial: League; onReset: () => void }) {
  const [lg, setLg] = useState<League>(initial);
  const lgRef = useRef(lg);
  lgRef.current = lg;
  const turnStart = useRef(Date.now());
  const [remaining, setRemaining] = useState(initial.pickSeconds);

  const [q, setQ] = useState('');
  const [pos, setPos] = useState<PosFilter>('ALL');
  const [school, setSchool] = useState('ALL');
  const [announce, setAnnounce] = useState('');

  const info = LEAGUES[lg.league];
  const clock = onTheClock(lg);
  const userOnClock = !!clock?.team.isUser;

  useEffect(() => { saveLeague(lg); }, [lg]);

  /* every new pick restarts the clock */
  useEffect(() => {
    turnStart.current = Date.now();
    setRemaining(lg.pickSeconds);
  }, [lg.picks.length, lg.pickSeconds]);

  const doPick = useCallback((playerId: string, auto: boolean, expectedLen: number) => {
    setLg((cur) => (cur.picks.length !== expectedLen ? cur : makePick(cur, playerId, auto)));
  }, []);

  /* clock tick + auto-pick when the user's time runs out */
  useEffect(() => {
    if (lg.status === 'done') return;
    const t = setInterval(() => {
      const cur = lgRef.current;
      const c = onTheClock(cur);
      if (!c) return;
      const rem = Math.max(0, Math.ceil(cur.pickSeconds - (Date.now() - turnStart.current) / 1000));
      setRemaining(rem);
      if (rem <= 0 && c.team.isUser) {
        const p = chooseFor(cur, c.team.id, true);
        if (p) doPick(p.id, true, cur.picks.length);
      }
    }, 250);
    return () => clearInterval(t);
  }, [lg.status, doPick]);

  /* sample teams pick on their own, a beat after their turn starts */
  useEffect(() => {
    const c = onTheClock(lg);
    if (!c || c.team.isUser) return;
    const len = lg.picks.length;
    const t = setTimeout(() => {
      const cur = lgRef.current;
      const cc = onTheClock(cur);
      if (!cc || cc.team.isUser || cur.picks.length !== len) return;
      const p = chooseFor(cur, cc.team.id, false);
      if (p) doPick(p.id, true, len);
    }, 700 + Math.random() * 900);
    return () => clearTimeout(t);
  }, [lg, doPick]);

  /* announce the user's turn to assistive tech */
  useEffect(() => {
    if (userOnClock && clock) setAnnounce(`You are on the clock. Pick ${pickLabel(clock.round, clock.slot)}.`);
  }, [userOnClock, clock?.n]); // eslint-disable-line react-hooks/exhaustive-deps

  const taken = useMemo(() => pickedIds(lg), [lg]);
  const queueSet = useMemo(() => new Set(lg.queue), [lg.queue]);
  const available = useMemo(() => {
    const ql = q.trim().toLowerCase();
    return getPool(lg.league).filter((p) => {
      if (taken.has(p.id)) return false;
      if (pos !== 'ALL' && p.pos !== pos) return false;
      if (school !== 'ALL' && p.school !== school) return false;
      if (ql && !`${p.name} ${p.school}`.toLowerCase().includes(ql)) return false;
      return true;
    });
  }, [lg.league, taken, q, pos, school]);

  const toggleQueue = (id: string) =>
    setLg((cur) => ({ ...cur, queue: cur.queue.includes(id) ? cur.queue.filter((x) => x !== id) : [...cur.queue, id] }));

  const userTeam = lg.teams.find((t) => t.isUser)!;
  const mine = rosterSlots(teamPlayers(lg, userTeam.id));
  const recent = lg.picks.slice(-3);
  const teamName = (id: string) => lg.teams.find((t) => t.id === id)?.name ?? '';
  const mm = `${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}`;

  /* ----- finished ----- */
  if (lg.status === 'done' || !clock) {
    const ranked = lg.teams
      .map((t) => {
        const players = teamPlayers(lg, t.id);
        return { t, players, total: Math.round(players.reduce((s, p) => s + p.fp, 0) * 10) / 10 };
      })
      .sort((a, b) => b.total - a.total);
    return (
      <div className="draft on-ink" style={{ minHeight: 'calc(100svh - var(--header-h))' }}>
        <div className="wrap">
          <p className="crumbs"><Link href="/leagues">My leagues</Link> / {lg.name}</p>
          <h2>Draft <span>complete.</span></h2>
          <p className="sample" role="status">Teams ranked by combined fantasy points per game. Weekly matchups come next.</p>
          <ol className="teamlist on-ink" style={{ borderColor: 'var(--paper)' }}>
            {ranked.map((r, i) => (
              <li key={r.t.id} style={{ borderColor: 'var(--paper)', color: r.t.isUser ? 'var(--gold)' : undefined, display: 'grid', gridTemplateColumns: '40px 1fr auto', gap: 12 }}>
                <span>{i + 1}</span>
                <span>{r.t.name}<small style={{ display: 'block', color: 'var(--muted-on-ink)' }}>{r.players.map((p) => p.name).join(', ')}</small></span>
                <span>{r.total.toFixed(1)}</span>
              </li>
            ))}
          </ol>
          <div className="cta-row">
            <button type="button" className="btn" onClick={onReset}>Draft again</button>
            <Link className="btn line" href="/leagues">My leagues</Link>
          </div>
        </div>
      </div>
    );
  }

  /* ----- live draft ----- */
  const boardCols = `44px repeat(${lg.teamCount}, minmax(96px, 1fr))`;

  return (
    <div className="draft on-ink" style={{ paddingTop: 'clamp(24px,4vw,48px)' }}>
      <div className="wrap">
        <div className="dtop">
          <div>
            <p className="crumbs"><Link href="/leagues">My leagues</Link> / {lg.name}</p>
            <p className="sample">{info.label} {info.season} &middot; snake &middot; {ROUNDS} rounds &middot; {lg.pickSeconds}s clock</p>
          </div>
        </div>

        <div className="sr-only" role="status" aria-live="polite">{announce}</div>

        <div className="room">
          <div className={`room-head sticky${userOnClock ? ' is-me' : ''}`}>
            <div className="otc">
              {userOnClock ? 'You’re on the clock' : `On the clock · ${clock.team.name}`} &middot; Pick {pickLabel(clock.round, clock.slot)}
            </div>
            <div className={`clock${remaining <= 10 ? ' is-low' : ''}`} aria-label="Pick timer">{mm}</div>
          </div>

          <ul className="tick" aria-label="Latest picks">
            {[0, 1, 2].map((i) => {
              const p = recent[i - (3 - recent.length)];
              const pl = p ? playerById(lg.league, p.playerId) : null;
              return p && pl ? (
                <li key={p.n}><em>{pickLabel(p.round, ((p.n - 1) % lg.teamCount) + 1)}</em><b>{pl.name}</b><span>{teamName(p.teamId)}</span></li>
              ) : (
                <li key={`e${i}`}><em>&mdash;</em><b>&nbsp;</b><span>&nbsp;</span></li>
              );
            })}
          </ul>

          <div className="filters" role="search">
            <input type="search" aria-label="Search players" placeholder="Search players or schools" value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="seg" role="group" aria-label="Position">
              {(['ALL', 'G', 'F', 'C'] as PosFilter[]).map((p) => (
                <button key={p} type="button" aria-pressed={pos === p} onClick={() => setPos(p)}>{p === 'ALL' ? 'All' : p}</button>
              ))}
            </div>
            <select aria-label="School" value={school} onChange={(e) => setSchool(e.target.value)}>
              <option value="ALL">All schools</option>
              {info.schools.map((s) => (<option key={s.code} value={s.code}>{s.code}</option>))}
            </select>
          </div>

          <div className="pool-wrap">
            <table className="pool">
              <thead>
                <tr><th></th><th>Player &middot; {info.season}</th><th>PPG</th><th>RPG</th><th>APG</th><th>FP</th><th></th></tr>
              </thead>
              <tbody>
                {available.slice(0, 80).map((p: Player, i) => (
                  <tr key={p.id}>
                    <td className="c-rank">{i + 1}</td>
                    <td className="c-name"><b>{p.name}</b><span>{p.school} &middot; {p.pos}</span></td>
                    <td>{p.ppg.toFixed(1)}</td><td>{p.rpg.toFixed(1)}</td><td>{p.apg.toFixed(1)}</td>
                    <td className="c-fp">{p.fp.toFixed(1)}</td>
                    <td className="c-act">
                      <button type="button" className="q-btn" aria-pressed={queueSet.has(p.id)} aria-label={`${queueSet.has(p.id) ? 'Remove' : 'Add'} ${p.name} ${queueSet.has(p.id) ? 'from' : 'to'} queue`} onClick={() => toggleQueue(p.id)}>&#9733;</button>
                      <button type="button" className="draft-btn" disabled={!userOnClock} onClick={() => doPick(p.id, false, lg.picks.length)} aria-label={`Draft ${p.name}`}>Draft</button>
                    </td>
                  </tr>
                ))}
                {available.length === 0 && (
                  <tr><td colSpan={7} style={{ textAlign: 'center', padding: 28, color: 'var(--muted-on-ink)' }}>No players match. Clear the search or filters.</td></tr>
                )}
              </tbody>
            </table>
          </div>

          <aside className="mine">
            <h3>{userTeam.name}</h3>
            <ul className="ros">
              {mine.map((s, i) => (
                <li key={i}>
                  <i>{s.slot}</i>
                  {s.player ? <span style={{ margin: 0 }}><b>{s.player.name}</b><span>{s.player.school}</span></span> : <span className="empty">Open</span>}
                </li>
              ))}
            </ul>
            <h3 style={{ marginTop: 22 }}>Queue ({lg.queue.length})</h3>
            {lg.queue.length === 0 ? (
              <p className="sample">Star players to queue them. If your clock hits zero, we draft your top queued player.</p>
            ) : (
              <ul className="ros">
                {lg.queue.slice(0, 6).map((id) => {
                  const p = playerById(lg.league, id);
                  return p ? (
                    <li key={id}><i>&#9733;</i><span style={{ margin: 0 }}><b>{p.name}</b><span>{p.school} &middot; {p.pos}</span></span></li>
                  ) : null;
                })}
              </ul>
            )}
          </aside>
        </div>

        <section aria-labelledby="board-h">
          <h3 id="board-h" className="sample" style={{ fontFamily: 'var(--poster)', fontSize: 18, letterSpacing: '.14em', textTransform: 'uppercase', marginBottom: 10 }}>Draft board</h3>
          <div className="board-wrap">
            <div className="board" style={{ gridTemplateColumns: boardCols }}>
              <div className="bh" />
              {lg.teams.map((t) => (<div key={t.id} className={`bh${t.isUser ? ' me' : ''}`} title={t.name}>{t.name}</div>))}
              {Array.from({ length: ROUNDS }).flatMap((_, r) => [
                <div key={`r${r}`} className="rn">{r + 1}</div>,
                ...lg.teams.map((t, ti) => {
                  const n = r * lg.teamCount + (r % 2 === 0 ? ti : lg.teamCount - 1 - ti);
                  const pk = lg.picks[n];
                  const pl = pk ? playerById(lg.league, pk.playerId) : null;
                  const isNow = n === lg.picks.length;
                  return (
                    <div key={`c${r}-${ti}`} className={`cell${isNow ? ' now' : ''}${t.isUser ? ' mine' : ''}`}>
                      {pl ? (<><b>{pl.name}</b><span>{pl.school} &middot; {pl.pos}</span></>) : isNow ? (<b>On the clock</b>) : (<span>{pickLabel(r + 1, ti + 1)}</span>)}
                    </div>
                  );
                }),
              ])}
            </div>
          </div>
        </section>
        <p className="sample">Sample players and stats for the demo. Your picks are saved in this browser.</p>
      </div>
    </div>
  );
}
