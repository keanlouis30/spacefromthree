import { BOT_TEAM_NAMES, LeagueKey, Player, Pos, getPool, playerById } from './data';

export const ROUNDS = 8;
export const STARTER_SLOTS: Pos[] = ['G', 'G', 'F', 'F', 'C'];
export const SLOT_LABELS = ['G', 'G', 'F', 'F', 'C', 'BN', 'BN', 'BN'] as const;

export interface DraftTeam { id: string; name: string; isUser: boolean }
export interface DraftPick { n: number; round: number; teamId: string; playerId: string; auto: boolean }

export interface League {
  id: string;
  name: string;
  league: LeagueKey;
  teamCount: number;
  pickSeconds: number;
  inviteCode: string;
  owner: string;
  status: 'lobby' | 'drafting' | 'done';
  teams: DraftTeam[]; /* draft order, round 1 */
  picks: DraftPick[];
  queue: string[];
  createdAt: number;
}

export const totalPicks = (l: Pick<League, 'teamCount'>) => l.teamCount * ROUNDS;

/* Snake order: odd rounds run 1..N, even rounds N..1. */
export function teamIndexForPick(pickIndex: number, teamCount: number): number {
  const round = Math.floor(pickIndex / teamCount);
  const pos = pickIndex % teamCount;
  return round % 2 === 0 ? pos : teamCount - 1 - pos;
}

export function onTheClock(l: League): { team: DraftTeam; n: number; round: number; slot: number } | null {
  const n = l.picks.length;
  if (n >= totalPicks(l)) return null;
  const idx = teamIndexForPick(n, l.teamCount);
  return { team: l.teams[idx], n: n + 1, round: Math.floor(n / l.teamCount) + 1, slot: idx + 1 };
}

export const pickLabel = (round: number, slot: number) => `${round}.${String(slot).padStart(2, '0')}`;

export function pickedIds(l: League): Set<string> {
  return new Set(l.picks.map((p) => p.playerId));
}

export function teamPlayers(l: League, teamId: string): Player[] {
  return l.picks
    .filter((p) => p.teamId === teamId)
    .map((p) => playerById(l.league, p.playerId))
    .filter((p): p is Player => !!p);
}

/* Place players into G,G,F,F,C starters first; the rest go to the bench. */
export function rosterSlots(players: Player[]): ({ slot: string; player: Player | null })[] {
  const slots: ({ slot: string; player: Player | null })[] = SLOT_LABELS.map((s) => ({ slot: s, player: null }));
  const bench: Player[] = [];
  players.forEach((p) => {
    const i = slots.findIndex((s, k) => k < STARTER_SLOTS.length && s.slot === p.pos && !s.player);
    if (i >= 0) slots[i].player = p; else bench.push(p);
  });
  let b = STARTER_SLOTS.length;
  bench.forEach((p) => { if (b < slots.length) slots[b++].player = p; });
  return slots;
}

/* Best available for a team: its own queue first, otherwise highest FP weighted by positional need. */
export function chooseFor(l: League, teamId: string, useQueue: boolean, rand = Math.random): Player | null {
  const taken = pickedIds(l);
  const pool = getPool(l.league).filter((p) => !taken.has(p.id));
  if (!pool.length) return null;
  if (useQueue) {
    for (const id of l.queue) {
      const p = pool.find((x) => x.id === id);
      if (p) return p;
    }
    return pool[0];
  }
  const have = teamPlayers(l, teamId);
  const open: Record<Pos, number> = { G: 2, F: 2, C: 1 };
  have.forEach((p) => { if (open[p.pos] > 0) open[p.pos] -= 1; });
  let best: Player | null = null;
  let bestScore = -Infinity;
  pool.slice(0, 18).forEach((p) => {
    const need = open[p.pos] > 0 ? 1.15 : 0.9;
    const score = p.fp * need * (0.92 + rand() * 0.16);
    if (score > bestScore) { bestScore = score; best = p; }
  });
  return best;
}

export function makePick(l: League, playerId: string, auto: boolean): League {
  const clock = onTheClock(l);
  if (!clock || pickedIds(l).has(playerId)) return l;
  const picks = [...l.picks, { n: clock.n, round: clock.round, teamId: clock.team.id, playerId, auto }];
  const done = picks.length >= totalPicks(l);
  return { ...l, picks, queue: l.queue.filter((id) => id !== playerId), status: done ? 'done' : 'drafting' };
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createLeague(input: { name: string; league: LeagueKey; teamCount: number; pickSeconds: number; owner: string; userTeamName: string }): League {
  const bots: DraftTeam[] = shuffle(BOT_TEAM_NAMES).slice(0, input.teamCount - 1).map((name, i) => ({ id: `bot-${i}`, name, isUser: false }));
  const user: DraftTeam = { id: 'user', name: input.userTeamName || 'My Team', isUser: true };
  return {
    id: Math.random().toString(36).slice(2, 10),
    name: input.name,
    league: input.league,
    teamCount: input.teamCount,
    pickSeconds: input.pickSeconds,
    inviteCode: Math.random().toString(36).slice(2, 8).toUpperCase(),
    owner: input.owner,
    status: 'lobby',
    teams: [user, ...bots],
    picks: [],
    queue: [],
    createdAt: Date.now(),
  };
}

/* Draft order is randomized when the draft starts. */
export function startDraft(l: League): League {
  return { ...l, status: 'drafting', teams: shuffle(l.teams), picks: [], queue: l.queue };
}

/* ---- demo persistence (localStorage). Swap for Supabase tables. ---- */
const KEY = 'sf3:leagues';
export function loadLeagues(): League[] {
  try { return JSON.parse(localStorage.getItem(KEY) || '[]') as League[]; } catch { return []; }
}
export function saveLeague(l: League) {
  try {
    const all = loadLeagues().filter((x) => x.id !== l.id);
    all.unshift(l);
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch { /* storage unavailable */ }
}
export function deleteLeague(id: string) {
  try { localStorage.setItem(KEY, JSON.stringify(loadLeagues().filter((x) => x.id !== id))); } catch { /* */ }
}
export function findLeague(id: string): League | undefined {
  return loadLeagues().find((l) => l.id === id);
}
