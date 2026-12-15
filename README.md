# Space From Three

A carefully crafted third space for sports: the home for Space From Three's reels and stories.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages

- `/` homepage: a scroll-driven reel slider, the four featured stories, and a filterable index of everything.
- `/reels` every reel.
- `/stories` written pieces and their article pages.

## Adding content

- **A reel:** add an entry at the top of `src/lib/reels.ts`. The code is the part after `/reel/` in the Instagram link. Also save the reel's cover as `public/reels/<code>.jpg` (9:16), which the pages use instead of loading Instagram. The homepage and `/reels` list them in that order.
- **A story:** add an entry to `src/lib/stories.ts`, plus its card character in `STORY_MARKS`. `FEATURED` picks the four on the homepage.

Then deploy. On the homepage a reel opens on Instagram; `/reels` plays them in place through Instagram's official embed, which loads Instagram's script.

## Link previews

Shared links show a title, a description and a 1200x630 card. Page text comes from `pageMeta()` in `src/lib/seo.ts`; a story's description is its `blurb`. The card itself is drawn in `src/lib/og.tsx` from the three newest reels, so it updates when you add one.

## School colours

Visitors can recolour the site for any of the eight UAAP schools from the header. The palettes are the `[data-school]` blocks at the top of `src/app/globals.css`; the menu list is `src/lib/schools.ts`. The colour values are close approximations, not official brand codes.

## Fantasy draft

Shelved for now. The demo build (leagues, snake draft room, mock sign-in) is in git history up to commit `f0dfa3b`. `supabase/schema.sql` is kept for when it returns.

## Deploy

Live at https://spacefromthree.keanrosales.com, self-hosted on the same Arch box and Cloudflare tunnel as keanrosales.com.

```
browser -> Cloudflare -> cloudflared -> Caddy :4003 -> this app (next start) :4013
```

On the box, as your normal user: `bash scripts/deploy.sh` (pull, build, publish a release under `/srv/spacefromthree/releases`, flip the `current` symlink, restart the `spacefromthree` service, health-check). The systemd unit is `deploy/spacefromthree.service`. The Caddy block and tunnel route live in the keanrosales.com repo (`deploy/Caddyfile.spacefromthree`, `deploy/cloudflared-ingress.example.yml`, and its `my-website/DEPLOYMENT.md`), so deploying that repo with `scripts/deploy-all.sh` keeps the subdomain wired up. The step-by-step one-time setup is in that DEPLOYMENT.md.

## Design

Editorial look matched to the @spacefromthree Instagram: cream paper, black ink, one green (purple and gold on story cards), heavy poster type (Big Shoulders Display) with Archivo for text. The static design studies are in `design/`.
