/*! Month · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightMonth.tsx and fortnight-month.ts in components/fortnight/.
// FortnightMonth starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightMonth from '@/components/fortnight/FortnightMonth';

export default function Page() {
  return (
    <main>
      <FortnightMonth />
    </main>
  );
}
