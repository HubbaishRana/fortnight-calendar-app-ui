/*! Schedule · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightSchedule.tsx and fortnight-schedule.ts in components/fortnight/.
// FortnightSchedule starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightSchedule from '@/components/fortnight/FortnightSchedule';

export default function Page() {
  return (
    <main>
      <FortnightSchedule />
    </main>
  );
}
