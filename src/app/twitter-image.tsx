import { OG_SIZE, shareCard } from '@/lib/og';

export const alt = 'Space From Three: a third space for sports';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return shareCard();
}
