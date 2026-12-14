/*! New event · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightNew.tsx and fortnight-new.ts in components/fortnight/.
// FortnightNew starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightNew from '@/components/fortnight/FortnightNew';

export default function Page() {
  return (
    <main>
      <FortnightNew />
    </main>
  );
}
