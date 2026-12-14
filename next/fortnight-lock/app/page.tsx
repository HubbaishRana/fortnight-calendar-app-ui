/*! Lock screen · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightLock.tsx and fortnight-lock.ts in components/fortnight/.
// FortnightLock starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightLock from '@/components/fortnight/FortnightLock';

export default function Page() {
  return (
    <main>
      <FortnightLock />
    </main>
  );
}
