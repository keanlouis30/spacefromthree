# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js + Supabase (Google sign-in, Postgres, Realtime for the draft room). Chosen by the user.

## Users
Friend groups in the Philippines (barkadas, org-mates, classmates) who follow UAAP and NCAA college basketball. One member creates a private league, shares an invite link, and the group drafts together. Most will arrive on phones. Readers of Space From Three's articles and videos are a second audience who may never draft.

## Product Purpose
Space From Three ("a carefully crafted third space for sports") is a fantasy draft website for Philippine collegiate leagues. A user signs in with Google, picks a league (UAAP or NCAA, any available one), creates or joins a league, and runs a live ESPN-style draft using real player stats. Alongside the game sits a neutral space of articles and videos made by the Space From Three team, so the brand earns coverage beyond the game itself. Success: groups finish drafts and come back weekly, and readers discover the editorial content.

## Positioning
The only fantasy draft built for UAAP and NCAA with real box-score stats, sitting inside an editorial publication about the same leagues. ESPN and similar apps do not cover Philippine collegiate play.

## Operating Context
- Draft flow follows ESPN fantasy: snake draft with order reversing each round, pick clock, pick ticker, player pool, queue, auto-draft on timeout, draft board grid. Auction mode is a possible later addition.
- Defaults under discussion (not yet confirmed): men's basketball first, 8 teams, 10 rounds, 60 second pick clock, points-based scoring modelled on UAAP statistical points.
- Stats come from https://uaap.livestats.ph/ and https://ncaa.livestats.ph/. Observed: server-rendered HTML, no visible JSON API. Per-tournament pages (e.g. /tournaments/uaap-season-89-men-s-basketball), game pages via ?game_id=N, box scores with minutes, points, FG/2P/3P/FT, rebounds, assists, turnovers, steals, blocks, fouls, plus/minus. UAAP Seasons 87 to 89 are listed, with men's, women's and age-group divisions.

## Capabilities and Constraints
- Auth: Google sign-in only.
- Any league selectable by the user (UAAP or NCAA, and their divisions as data allows).
- Stats are synced into the project's own database, not scraped per request.
- Livestats usage: the user confirmed they have permission to pull from it.
- Undecided: scoring formula presets, roster composition, auction mode, women's and volleyball coverage, matchup and standings phase after the draft.

## Brand Commitments
- Name: Space From Three, wordmark "(sf3)" with the tagline "a digital third space for sports".
- Instagram: @spacefromthree. The user wants the site's look to follow this profile and an editorial design philosophy.
- Content voice on the profile: conversational sports writing, recaps, predictions, rivalry pieces, and player-focused features in short paragraphs.

## Evidence on Hand
- Existing Instagram carousel posts: UAAP Weekend Recap, UAAP 89 Week 1 Recap with Final 4 predictions, Ateneo/La Salle #100, Rivalry Resurgence, New Age Gilas, Mamba Moments, Anatomy of a Superteam.
- Absent: no testimonials, user counts, or press. The account has 49 followers; do not imply a large audience.

## Product Principles
1. The game and the publication are one product: every draft screen can link to a story, and every story can link into a league.
2. Real stats over invented ones. Show the source and the season.
3. Draft room speed and clarity come first on a phone.
4. Friends are the unit of play: private leagues and invite links before public matchmaking.
5. Neutral editorial space: coverage is fair to every school.

## Accessibility & Inclusion
School team colors must never be the only way to tell teams apart; use names and crests too. Fast text-first layouts for mobile data on Philippine networks.
