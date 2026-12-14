/*! Day · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightDay.tsx and fortnight-day.ts in components/fortnight/.
// FortnightDay starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightDay from '@/components/fortnight/FortnightDay';

export default function Page() {
  return (
    <main>
      <FortnightDay />
    </main>
  );
}
