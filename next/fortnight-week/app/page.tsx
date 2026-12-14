/*! Week · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightWeek.tsx and fortnight-week.ts in components/fortnight/.
// FortnightWeek starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightWeek from '@/components/fortnight/FortnightWeek';

export default function Page() {
  return (
    <main>
      <FortnightWeek />
    </main>
  );
}
