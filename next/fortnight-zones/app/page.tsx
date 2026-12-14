/*! Time zones · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightZones.tsx and fortnight-zones.ts in components/fortnight/.
// FortnightZones starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightZones from '@/components/fortnight/FortnightZones';

export default function Page() {
  return (
    <main>
      <FortnightZones />
    </main>
  );
}
