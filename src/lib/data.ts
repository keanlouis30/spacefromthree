/* Sample data for the demo build. Replace the generated player pool with the
   livestats.ph sync (see supabase/schema.sql). Standings come from the
   Space From Three UAAP Weekend Recap post. */

export type LeagueKey = 'uaap' | 'ncaa';
export type Pos = 'G' | 'F' | 'C';

export interface School { code: string; name: string }
export interface LeagueInfo {
  key: LeagueKey;
  label: string;
  fullName: string;
  season: string;
  schools: School[];
}

export const LEAGUES: Record<LeagueKey, LeagueInfo> = {
  uaap: {
    key: 'uaap',
    label: 'UAAP',
    fullName: 'University Athletic Association of the Philippines',
    season: 'Season 89',
    schools: [
      { code: 'ADMU', name: 'Ateneo' },
      { code: 'ADU', name: 'Adamson' },
      { code: 'DLSU', name: 'La Salle' },
      { code: 'FEU', name: 'Far Eastern' },
      { code: 'NU', name: 'National U' },
      { code: 'UE', name: 'UE' },
      { code: 'UP', name: 'UP' },
      { code: 'UST', name: 'UST' },
    ],
  },
  ncaa: {
    key: 'ncaa',
    label: 'NCAA',
    fullName: 'National Collegiate Athletic Association (Philippines)',
    season: 'Season 101',
    schools: [
      { code: 'CSB', name: 'Benilde' },
      { code: 'ARE', name: 'Arellano' },
      { code: 'EAC', name: 'EAC' },
      { code: 'JRU', name: 'JRU' },
      { code: 'LET', name: 'Letran' },
      { code: 'LYC', name: 'Lyceum' },
      { code: 'MAP', name: 'Mapua' },
      { code: 'PER', name: 'Perpetual' },
      { code: 'SBU', name: 'San Beda' },
      { code: 'SSC', name: 'San Sebastian' },
    ],
  },
};

export const LEAGUE_KEYS: LeagueKey[] = ['uaap', 'ncaa'];

export interface Player {
  id: string;
  league: LeagueKey;
  name: string;
  school: string;
  pos: Pos;
  ppg: number;
  rpg: number;
  apg: number;
  spg: number;
  bpg: number;
  tov: number;
  fp: number;
}

/* ---- scoring: 1 pt, 1.2 reb, 1.5 ast, 3 stl, 3 blk, -1 tov ---- */
export function fantasyPoints(p: Pick<Player, 'ppg' | 'rpg' | 'apg' | 'spg' | 'bpg' | 'tov'>): number {
  return Math.round((p.ppg + 1.2 * p.rpg + 1.5 * p.apg + 3 * p.spg + 3 * p.bpg - p.tov) * 10) / 10;
}

/* ---- deterministic sample pool (NOT real players) ---- */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const FIRST = ['Migs', 'Rico', 'Carlo', 'Paolo', 'Enzo', 'Gab', 'Kyle', 'Luis', 'Marco', 'Nico', 'Jared', 'Ivan', 'Renz', 'Josh', 'Ben', 'Dom', 'Kiefer', 'Tyron', 'Jamie', 'Lance'];
const LAST = ['Dela Cruz', 'Santos', 'Reyes', 'Ramos', 'Garcia', 'Mendoza', 'Torres', 'Flores', 'Castillo', 'Villanueva', 'Aquino', 'Bautista', 'Navarro', 'Salazar', 'Domingo', 'Pascual', 'Soriano', 'Valdez', 'Aguilar', 'Cabrera'];
const POS: Pos[] = ['G', 'G', 'F', 'F', 'C', 'G', 'F', 'C', 'G', 'F'];
const PER_SCHOOL = 10;
const r1 = (n: number) => Math.round(n * 10) / 10;

const poolCache: Partial<Record<LeagueKey, Player[]>> = {};
export function getPool(league: LeagueKey): Player[] {
  const cached = poolCache[league];
  if (cached) return cached;
  const out: Player[] = [];
  LEAGUES[league].schools.forEach((s) => {
    for (let k = 0; k < PER_SCHOOL; k++) {
      const id = `${league}-${s.code}-${k}`;
      const rnd = mulberry32(hash(id));
      const pos = POS[k];
      const star = 1 - k * 0.085;
      const ppg = r1(4 + star * 11 + rnd() * 4);
      const rpg = r1((pos === 'C' ? 5.5 : pos === 'F' ? 3.8 : 2) + star * 3 + rnd() * 2);
      const apg = r1((pos === 'G' ? 3.2 : pos === 'F' ? 1.6 : 0.9) + star * 2 + rnd() * 1.4);
      const spg = r1(0.4 + star * 0.9 + rnd() * 0.6);
      const bpg = r1((pos === 'C' ? 1.2 : pos === 'F' ? 0.5 : 0.1) + star * 0.5 + rnd() * 0.4);
      const tov = r1(1 + rnd() * 1.6);
      /* (first, last) pairs are unique across the pool */
      const n = out.length;
      const first = FIRST[n % FIRST.length];
      const last = LAST[(Math.floor(n / FIRST.length) * 3 + (n % FIRST.length) * 7) % LAST.length];
      out.push({ id, league, name: `${first} ${last}`, school: s.code, pos, ppg, rpg, apg, spg, bpg, tov, fp: fantasyPoints({ ppg, rpg, apg, spg, bpg, tov }) });
    }
  });
  out.sort((a, b) => b.fp - a.fp);
  poolCache[league] = out;
  return out;
}

export function playerById(league: LeagueKey, id: string): Player | undefined {
  return getPool(league).find((p) => p.id === id);
}

/* ---- from the UAAP Weekend Recap post ---- */
export const UAAP_STANDINGS = [
  { code: 'FEU', w: 4, l: 1, color: '#0a6b3b' },
  { code: 'NU', w: 4, l: 2, color: '#14217a' },
  { code: 'UP', w: 3, l: 2, color: '#6e1a28' },
  { code: 'ADU', w: 3, l: 2, color: '#3a6fd0' },
  { code: 'DLSU', w: 3, l: 3, color: '#0a6b3b' },
  { code: 'ADMU', w: 3, l: 3, color: '#14217a' },
  { code: 'UST', w: 2, l: 3, color: '#f2b705' },
  { code: 'UE', w: 0, l: 6, color: '#c0392b' },
];

export const BOT_TEAM_NAMES = [
  'Rebound Szn', 'Dos Por Tres', 'Mid-Range Mafia', 'Bench Mob', 'Kuya’s Corner',
  'Sunday League', 'Pick & Roll Call', 'Fastbreak FC', 'Hardwood Heroes',
];
