import type { Metadata } from 'next';
import { Mail } from 'lucide-react';

export const metadata: Metadata = {
  title: {
    absolute: 'HAPPENO | Event Registration & Ticketing',
  },
  description:
    'HAPPENO helps college fest organizers manage event registrations and passes, set solo, duo, and team participation rules, and verify pass eligibility.',
};

export default function HappenoPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-neutral-50 px-6 py-12 text-neutral-900">
      <section
        aria-labelledby="happeno-heading"
        className="w-full max-w-2xl rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm sm:p-10"
      >
        <div className="space-y-8">
          <header className="space-y-3">
            <h1
              id="happeno-heading"
              className="text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl"
            >
              HAPPENO
            </h1>
            <p className="text-lg font-medium leading-snug text-neutral-800 sm:text-xl">
              Event registration and ticketing for college fests
            </p>
          </header>

          <div className="space-y-4">
            <p className="text-base leading-relaxed text-neutral-700 sm:text-lg">
              HAPPENO helps college fest organizers manage event registrations
              and passes. Organizers can set participation rules for solo, duo,
              and team events and verify eligibility for different pass
              categories.
            </p>
            <p className="text-base leading-relaxed text-neutral-700 sm:text-lg">
              HAPPENO is developed and maintained by Shubham Gundu.
            </p>
          </div>

          <div className="space-y-2 border-t border-neutral-200 pt-6">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Contact
            </h2>
            <a
              href="mailto:queries@shubhamgundu.in"
              className="inline-flex items-center gap-2.5 rounded text-base font-medium text-neutral-950 transition-colors hover:text-[var(--color-brand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-950 focus-visible:ring-offset-2 sm:text-lg"
            >
              <Mail size={18} aria-hidden="true" className="shrink-0" />
              <span>queries@shubhamgundu.in</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
