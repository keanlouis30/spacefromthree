import { Suspense } from 'react';
import type { Metadata } from 'next';
import { NewLeagueForm } from '@/components/NewLeagueForm';

export const metadata: Metadata = { title: 'Start a league' };

export default function NewLeaguePage() {
  return (
    <Suspense fallback={null}>
      <NewLeagueForm />
    </Suspense>
  );
}
