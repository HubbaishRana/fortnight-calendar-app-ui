/*! Inbox · Next.js page · Motionmart · Fortnight pack · © 2026 Motionmart. MIT License. */
// Next.js App Router (13.4+). Put FortnightInbox.tsx and fortnight-inbox.ts in components/fortnight/.
// FortnightInbox starts with 'use client', so this page stays a Server Component and needs no changes.
// Pages Router: import it the same way in pages/index.tsx.
import FortnightInbox from '@/components/fortnight/FortnightInbox';

export default function Page() {
  return (
    <main>
      <FortnightInbox />
    </main>
  );
}
