'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { RequireAuth } from './RequireAuth';
import { useAuth } from '@/lib/auth';
import { LEAGUES, LEAGUE_KEYS, LeagueKey } from '@/lib/data';
import { createLeague, saveLeague } from '@/lib/draft';

const TEAM_COUNTS = [4, 6, 8, 10];
const CLOCKS = [30, 60, 90];

function Form() {
  const router = useRouter();
  const params = useSearchParams();
  const { user } = useAuth();
  const initial = (params.get('league') === 'ncaa' ? 'ncaa' : 'uaap') as LeagueKey;

  const [league, setLeague] = useState<LeagueKey>(initial);
  const [name, setName] = useState('');
  const [teamName, setTeamName] = useState('');
  const [teams, setTeams] = useState(8);
  const [clock, setClock] = useState(60);

  const L = LEAGUES[league];
  const maxTeams = L.schools.length;
  const effectiveTeams = Math.min(teams, maxTeams);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const l = createLeague({
      name: name.trim() || `${L.label} Barkada League`,
      league,
      teamCount: effectiveTeams,
      pickSeconds: clock,
      owner: user?.name ?? 'You',
      userTeamName: teamName.trim() || 'Third Space FC',
    });
    saveLeague(l);
    router.push(`/leagues/${l.id}`);
  }

  return (
    <div className="page">
      <div className="wrap">
        <h1>Start a league</h1>
        <p className="lede">Choose the league, name your room, and set the clock. You&rsquo;ll get an invite code for your friends.</p>
        <form className="form" onSubmit={submit}>
          <div className="field">
            <span className="lab" id="lg-l">League</span>
            <div className="choices" role="group" aria-labelledby="lg-l">
              {LEAGUE_KEYS.map((k) => (
                <button key={k} type="button" aria-pressed={league === k} onClick={() => setLeague(k)}>{LEAGUES[k].label}</button>
              ))}
            </div>
            <span className="hint">{L.fullName} &middot; {L.season}</span>
          </div>
          <div className="field">
            <label htmlFor="name">League name</label>
            <input id="name" type="text" value={name} maxLength={40} placeholder={`${L.label} Barkada League`} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="team">Your team name</label>
            <input id="team" type="text" value={teamName} maxLength={28} placeholder="Third Space FC" onChange={(e) => setTeamName(e.target.value)} />
          </div>
          <div className="field">
            <span className="lab" id="tc-l">Teams</span>
            <div className="choices sm" role="group" aria-labelledby="tc-l">
              {TEAM_COUNTS.filter((n) => n <= maxTeams).map((n) => (
                <button key={n} type="button" aria-pressed={effectiveTeams === n} onClick={() => setTeams(n)}>{n}</button>
              ))}
            </div>
            <span className="hint">8 rounds, snake order. Empty seats are filled by sample teams until your friends join.</span>
          </div>
          <div className="field">
            <span className="lab" id="ck-l">Pick clock</span>
            <div className="choices sm" role="group" aria-labelledby="ck-l">
              {CLOCKS.map((s) => (
                <button key={s} type="button" aria-pressed={clock === s} onClick={() => setClock(s)}>{s}s</button>
              ))}
            </div>
          </div>
          <div className="cta-row"><button className="btn green" type="submit">Create league</button></div>
        </form>
      </div>
    </div>
  );
}

export function NewLeagueForm() {
  return <RequireAuth><Form /></RequireAuth>;
}
