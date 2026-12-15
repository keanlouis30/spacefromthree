export interface Story {
  slug: string;
  title: string;
  tag: string;
  blurb: string;
  body: string[];
}

/* Excerpts taken from the Space From Three Instagram posts.
   Replace with full articles from the CMS. */
export const STORIES: Story[] = [
  {
    slug: 'mamba-moments',
    title: 'Mamba moments',
    tag: 'Feature',
    blurb: 'A career in numbers: 5 titles, 2 Finals MVPs, 81 points in a night.',
    body: [
      'Five NBA championships. Two Finals MVPs. A league MVP, a scoring title, and 81 points in a single night.',
      'Full feature coming soon.',
    ],
  },
  {
    slug: 'anatomy-of-a-superteam',
    title: 'Anatomy of a superteam',
    tag: 'Analysis',
    blurb: 'Big names attract attention. Few make a splash in the playoffs.',
    body: [
      'Superteams create the biggest buzz in the offseason, but most fail to make a splash in the playoffs.',
      'Most of the endless discourse, 2K simulations, and hypotheticals fizzle out long before they ever produce a ring. Cementing only a few as legends of the game.',
      'Obviously, big names attract attention. But some of these squads failed to raise a banner, turning into mere ball knowledge. Here we take a look at why these teams defined a generation.',
    ],
  },
  {
    slug: 'uaap-89-week-1-recap',
    title: 'UAAP 89 week 1',
    tag: 'Recap',
    blurb: 'Early guess on the Final 4, with key points for notable squads.',
    body: [
      'The first couple games of the UAAP have brought us some bangers and we’re here to talk all about it. Key players, clutch moments, schemes and tactics, we’re all glad college hoops are back.',
      'Here’s an early guess on the Final 4 along with key points for notable squads.',
      'Our Final 4 picks: UP, UST, DLSU, FEU.',
    ],
  },
  {
    slug: 'new-age-gilas',
    title: 'New age Gilas',
    tag: 'National team',
    blurb: 'Back-to-back statement wins in Window 4 without a naturalized player.',
    body: [
      'Gilas Pilipinas secured back-to-back statement wins in Window 4 of the 2027 FIBA World Cup Asian Qualifiers.',
      'The National Team played without a naturalized player and showcased a new brand of basketball with a variety of lineups and schemes, some more successful than others. Either way, we were more than glad with the outcome of the window.',
    ],
  },
  {
    slug: 'rivalry-resurgence',
    title: 'Rivalry resurgence',
    tag: 'Preview',
    blurb: 'Taft and Katipunan clash for the hundredth time.',
    body: [
      'The age-old rivalry of Taft and Katipunan clash for the hundredth time tonight. The last time they went at it, DLSU knocked ADMU out of the F4. But this is a new year with new faces and both sides reloaded.',
      'Last 3 matches in the UAAP: 78–72 DLSU, 81–74 ADMU, 80–65 DLSU.',
    ],
  },
  {
    slug: 'uaap-weekend-recap',
    title: 'UAAP weekend recap',
    tag: 'Recap',
    blurb: 'Everything you missed this week at the U.',
    body: [
      'Everything you missed this week at the U. Starting from NU’s clutch win, to the drama-filled new-age rivalry of DLSU–UP. Stakes continue to rise as parity now reigns over the league, with FEU being the only team to lose just one game.',
    ],
  },
];

/* The big character on each story's card and tile. */
export const STORY_MARKS: Record<string, string> = {
  'mamba-moments': '24',
  'anatomy-of-a-superteam': '5',
  'new-age-gilas': '34',
  'rivalry-resurgence': '100',
  'uaap-89-week-1-recap': 'W1',
  'uaap-weekend-recap': 'U',
};

/* The four pieces stacked on the homepage and listed over each reel. */
export const FEATURED = ['mamba-moments', 'anatomy-of-a-superteam', 'new-age-gilas', 'rivalry-resurgence']
  .map((slug) => STORIES.find((st) => st.slug === slug) as Story);

export const storyBySlug = (slug: string) => STORIES.find((s) => s.slug === slug);
