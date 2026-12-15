/* Reels from @spacefromthree, newest first. To add one, paste its code (the part after /reel/ in the
   link) at the top. Blurbs are the opening of each reel's own caption. */
export interface Reel {
  code: string;
  tag: string;
  title: string;
  blurb: string;
  topic: 'UAAP' | 'Gilas';
}

export const REELS: Reel[] = [
  {
    code: 'Dg6iAeeSlGW',
    topic: 'UAAP',
    tag: 'Finals · Game 1',
    title: 'The gold standard',
    blurb: 'The Fighting Maroons take out a Yellow-and-Green thorn in their side, securing Game 1 of the S89 Finals after a close 89–85 victory over the Tamaraws.',
  },
  {
    code: 'Dg2CmPBxmB9',
    topic: 'UAAP',
    tag: 'Finals preview',
    title: 'It all comes down to this',
    blurb: 'The UP Fighting Maroons and FEU Tamaraws clash to cap off a nail-biting season.',
  },
  {
    code: 'DgovTpfKkyd',
    topic: 'UAAP',
    tag: 'Final Four',
    title: 'Thriller in Manila',
    blurb: 'Two matches, two game winners at Araneta, as the State U and the Tamaraws advance to the championship round.',
  },
  {
    code: 'DgUgmgoy-H0',
    topic: 'UAAP',
    tag: 'Eliminations',
    title: 'The Tamaraws are back',
    blurb: 'FEU returns to the Final Four with their depth and composure reigning over the defending champions.',
  },
  {
    code: 'DgOfs4-yqfU',
    topic: 'Gilas',
    tag: 'Gilas',
    title: 'Boatwright joins Gilas',
    blurb: 'Gilas Pilipinas looks to stay afloat in the World Cup Qualifiers, with Syria and Iran up next.',
  },
  {
    code: 'DgL7fV2ybp3',
    topic: 'UAAP',
    tag: 'UAAP 89',
    title: 'Three seasons wrap up',
    blurb: 'UST secures a play-in game and three squads finish their season. What it means for each of them.',
  },
  {
    code: 'DgH37U-SIqs',
    topic: 'UAAP',
    tag: 'UAAP 89',
    title: 'How the Archers got it done',
    blurb: 'What the Green Archers did right in their crucial win over UP, keeping them in play for a twice-to-beat.',
  },
  {
    code: 'DgE3wg4SDsQ',
    topic: 'UAAP',
    tag: 'Standings',
    title: 'Standings update, 11/23',
    blurb: 'Where the UAAP table stood on November 23.',
  },
];

export const INSTAGRAM_URL = 'https://www.instagram.com/spacefromthree/';
/* Saved from each reel so the pages never depend on Instagram to draw them. Add public/reels/<code>.jpg with every new reel. */
export const reelCover = (code: string) => `/reels/${code}.jpg`;
export const reelUrl = (code: string) => `https://www.instagram.com/reel/${code}/`;
