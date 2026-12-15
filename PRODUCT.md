# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js, self-hosted on the user's Arch box. No database or sign-in for the current scope.

## Users
Filipino sports fans who follow UAAP college basketball and Gilas Pilipinas, mostly on phones, many arriving from Instagram. They come to watch Space From Three's reels and read its recaps and features.

## Product Purpose
Space From Three ("a carefully crafted third space for sports") is a home for the team's own content: Instagram reels and written stories. It gives the brand a place beyond the Instagram feed. Success: visitors watch and read, then follow @spacefromthree.

## Positioning
A neutral, editorial take on Philippine basketball, made by the Space From Three team.

## Capabilities and Constraints
- Reels are embedded from Instagram (official embed), listed by hand in `src/lib/reels.ts`.
- Stories live in `src/lib/stories.ts`; most are excerpts from Instagram posts.
- The fantasy draft is shelved by the user's decision (December 2026). The earlier build is in git history at commit f0dfa3b and before.
- Stats: there is no official UAAP API and a Genius Sports licence is unaffordable, so if stats return they are scraped from the public livestats sites. The user earlier confirmed permission to pull from livestats.

## Brand Commitments
- Name: Space From Three, wordmark "(sf3)" with the tagline "a digital third space for sports".
- Instagram: @spacefromthree. The site's look follows this profile with an editorial design philosophy.
- Content voice: conversational sports writing, recaps, previews, rivalry pieces, and player-focused features.

## Evidence on Hand
- Eight Instagram reels (UAAP Season 89 eliminations through Finals Game 1, plus Gilas) and carousel posts.
- Absent: testimonials and press. The account had 148 followers in December 2026; do not imply a large audience.

## Product Principles
1. The content is the product: the newest reel and story are never more than a tap away.
2. Never show stale numbers or invented ones. Date what can go out of date.
3. Phone first, light on mobile data.
4. Neutral editorial space: coverage is fair to every school.

## Accessibility & Inclusion
School team colors must never be the only way to tell teams apart; use names and crests too.
