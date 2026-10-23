# Space From Three

A carefully crafted third space for sports: editorial stories and video, plus a fantasy draft for UAAP and NCAA basketball.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## What works today (demo build)

- Landing page, stories, and article pages.
- "Continue with Google" signs you in as a sample user (stored in localStorage).
- Create a league (UAAP or NCAA, 4 to 10 teams, 30/60/90 second clock), then run a real snake draft against sample teams: pick clock, auto-pick on timeout, queue, search and filters, draft board, results.
- Everything is saved in your browser. Players and stats are generated sample data, not real people.

## What is stubbed

| Piece | Today | To make it real |
| --- | --- | --- |
| Auth | `src/lib/auth.tsx`, fake user | Supabase Auth with the Google provider (`supabase.auth.signInWithOAuth({ provider: 'google' })`) |
| Leagues and picks | `src/lib/draft.ts`, localStorage | Tables in `supabase/schema.sql`; Supabase Realtime on `picks` for multiplayer |
| Players and stats | `src/lib/data.ts`, generated | Sync job reading uaap.livestats.ph and ncaa.livestats.ph into `players` and `player_game_stats` |
| Articles | `src/lib/stories.ts`, excerpts from Instagram posts | `articles` table or a CMS |

## Livestats notes

The sites serve server-rendered HTML with no JSON API. Tournament pages live at `/tournaments/uaap-season-89-men-s-basketball` and each game at `?game_id=N`, with box scores per game. A scheduled job should fetch new games, parse the box scores, and upsert them. Fantasy points: 1 per point, 1.2 per rebound, 1.5 per assist, 3 per steal, 3 per block, minus 1 per turnover.

## Design

Editorial look matched to the @spacefromthree Instagram: cream paper, black ink, one green, heavy poster type (Big Shoulders Display) with Archivo for text. The static design studies are in `design/`.
