/*! Event · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightEvent.tsx and fortnight-event.ts in components/fortnight/.
// FortnightEvent starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightEvent from '@/components/fortnight/FortnightEvent';

export default function Page() {
  return (
    <main>
      <FortnightEvent />
    </main>
  );
}
