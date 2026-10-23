-- Space From Three: Supabase schema (not applied yet; the demo build uses localStorage).
-- Run in the Supabase SQL editor after creating a project, then enable Google under Auth > Providers.

create table if not exists profiles (
  id uuid primary key references auth.users on delete cascade,
  display_name text not null,
  avatar_url text,
  created_at timestamptz not null default now()
);

create type league_key as enum ('uaap', 'ncaa');

-- Real players, synced from uaap.livestats.ph and ncaa.livestats.ph
create table if not exists schools (
  id serial primary key,
  league league_key not null,
  code text not null,
  name text not null,
  unique (league, code)
);

create table if not exists players (
  id serial primary key,
  league league_key not null,
  school_id int not null references schools(id),
  name text not null,
  position text check (position in ('G','F','C')),
  source_url text,
  unique (league, school_id, name)
);

create table if not exists games (
  id serial primary key,
  league league_key not null,
  season text not null,
  external_id text not null,          -- livestats game_id
  played_on date,
  unique (league, season, external_id)
);

create table if not exists player_game_stats (
  game_id int not null references games(id) on delete cascade,
  player_id int not null references players(id) on delete cascade,
  minutes numeric, points int, rebounds int, assists int, steals int, blocks int, turnovers int,
  primary key (game_id, player_id)
);

-- Season averages and fantasy points per game (1 pt, 1.2 reb, 1.5 ast, 3 stl, 3 blk, -1 tov)
create or replace view player_season_averages as
select p.id as player_id, g.league, g.season,
  avg(s.points) as ppg, avg(s.rebounds) as rpg, avg(s.assists) as apg,
  avg(s.steals) as spg, avg(s.blocks) as bpg, avg(s.turnovers) as tov,
  avg(s.points + 1.2*s.rebounds + 1.5*s.assists + 3*s.steals + 3*s.blocks - s.turnovers) as fp
from player_game_stats s
join games g on g.id = s.game_id
join players p on p.id = s.player_id
group by p.id, g.league, g.season;

-- Fantasy leagues and drafts
create table if not exists leagues (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references profiles(id),
  name text not null,
  league league_key not null,
  season text not null,
  team_count int not null check (team_count between 2 and 12),
  rounds int not null default 8,
  pick_seconds int not null default 60,
  invite_code text not null unique,
  status text not null default 'lobby' check (status in ('lobby','drafting','done')),
  created_at timestamptz not null default now()
);

create table if not exists fantasy_teams (
  id uuid primary key default gen_random_uuid(),
  league_id uuid not null references leagues(id) on delete cascade,
  owner_id uuid references profiles(id),   -- null = auto-drafted sample team
  name text not null,
  draft_slot int,
  unique (league_id, draft_slot)
);

create table if not exists picks (
  league_id uuid not null references leagues(id) on delete cascade,
  pick_number int not null,
  team_id uuid not null references fantasy_teams(id),
  player_id int not null references players(id),
  auto boolean not null default false,
  picked_at timestamptz not null default now(),
  primary key (league_id, pick_number),
  unique (league_id, player_id)             -- a player can only be drafted once per league
);

create table if not exists queues (
  team_id uuid not null references fantasy_teams(id) on delete cascade,
  player_id int not null references players(id),
  rank int not null,
  primary key (team_id, player_id)
);

-- Editorial content
create table if not exists articles (
  id serial primary key,
  slug text not null unique,
  title text not null,
  tag text not null,
  kind text not null default 'read' check (kind in ('read','video')),
  blurb text,
  body text,
  video_url text,
  published_at timestamptz
);

-- Row level security (outline): enable RLS on every table above, then
--  * players, schools, games, player_game_stats, articles: public read
--  * leagues, fantasy_teams, picks, queues: members of the league can read, owners write
--  * picks insert: only the team on the clock, enforced by a database function
-- Enable Realtime on picks so the draft room updates live for everyone.
