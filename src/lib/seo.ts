import type { Metadata } from 'next';

export const SITE_URL = 'https://spacefromthree.keanrosales.com';
export const SITE_NAME = 'Space From Three';
export const SITE_TAGLINE = 'A third space for sports';
export const SITE_DESCRIPTION = 'Reels and stories on UAAP basketball and Gilas, from a carefully crafted third space for sports.';

const CARD_ALT = 'Space From Three: a third space for sports';

/* What shows when a page is shared: the title, the line under it, and the card image
   (app/opengraph-image.tsx and app/twitter-image.tsx draw the card). */
export function pageMeta(opts: { title?: string; description: string; path: string; article?: boolean }): Metadata {
  const title = opts.title ? `${opts.title} · ${SITE_NAME}` : `${SITE_NAME}: ${SITE_TAGLINE}`;
  return {
    title: opts.title ?? { absolute: title },
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      title,
      description: opts.description,
      url: opts.path,
      siteName: SITE_NAME,
      locale: 'en_PH',
      type: opts.article ? 'article' : 'website',
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: CARD_ALT }],
    },
    twitter: { card: 'summary_large_image', title, description: opts.description, images: ['/twitter-image'] },
  };
}
