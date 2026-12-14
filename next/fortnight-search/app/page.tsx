/*! Search · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightSearch.tsx and fortnight-search.ts in components/fortnight/.
// FortnightSearch starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightSearch from '@/components/fortnight/FortnightSearch';

export default function Page() {
  return (
    <main>
      <FortnightSearch />
    </main>
  );
}
