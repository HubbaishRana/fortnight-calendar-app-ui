/*! Settings · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightSettings.tsx and fortnight-settings.ts in components/fortnight/.
// FortnightSettings starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightSettings from '@/components/fortnight/FortnightSettings';

export default function Page() {
  return (
    <main>
      <FortnightSettings />
    </main>
  );
}
