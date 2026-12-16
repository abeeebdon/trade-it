'use client';

import { toast } from 'sonner';
import CreditPartnerBanner from '../components/CreditPartnerBanner';
import CreditEligibilityGrid from '../components/CreditEligibilityGrid';
import CreditApplicationsTable from '../components/CreditApplicationsTable';
import ApplyCreditModal from '../modals/ApplyCreditModal';
import { CreditApplication, CreditEligibility } from '../types/exporter';

import {
  mockCreditApplications,
  mockCreditEligibility,
} from '../components/data';
import { useState } from 'react';

export default function Credit() {
  const [eligibility] = useState<CreditEligibility | null>(
    mockCreditEligibility,
  );

  const [applications, setApplications] = useState<CreditApplication[]>(
    mockCreditApplications,
  );

  const [open, setOpen] = useState(false);

  const handleSubmitApplication = (payload: {
    amount: number;
    term: number;
    purpose: string;
  }) => {
    if (!eligibility) return;

    const newApp: CreditApplication = {
      id: crypto.randomUUID(),

      application_number: `JMP-${Date.now()}`,

      amount_usd: payload.amount,

      offered_amount_usd: payload.amount,

      term_months: payload.term,

      offered_term_months: payload.term,

      indicative_apr: eligibility.indicative_apr_percent ?? undefined,

      offered_apr: eligibility.indicative_apr_percent ?? undefined,

      created_at: new Date().toISOString(),

      status: 'submitted',
    };

    setApplications((prev) => [newApp, ...prev]);

    toast.success('Application submitted successfully');

    setOpen(false);
  };

  if (!eligibility) {
    return (
      <div className="py-20 text-center text-[#9CA3AF]">
        Loading credit data...
      </div>
    );
  }

  return (
    <div className="relative min-h-[70vh]">
      <header className="mb-5">
        <h2 className="helix-h2">Credit</h2>
      </header>
      {/* Blurred page preview */}
      <div className="pointer-events-none select-none blur-xs opacity-70">
        <CreditPartnerBanner />
        <CreditEligibilityGrid elig={eligibility} />
        <CreditApplicationsTable applications={applications} />
      </div>

      {/* Coming soon overlay */}
      <div className="absolute inset-0 z-10 flex h-fit justify-center items-center p-4">
        <div className="helix-card w-full max-w-md p-8 text-center shadow">
          <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-primary">
            Coming soon
          </span>
          <h2 className="helix-h2 mt-4">Credit is almost here</h2>
          <p className="mt-2 text-sm text-muted">
            We&apos;re putting the finishing touches on exporter credit. Check
            back soon to view your eligibility and apply.
          </p>
        </div>
      </div>

      {open && (
        <ApplyCreditModal
          eligibility={eligibility}
          onClose={() => setOpen(false)}
          onSubmit={handleSubmitApplication}
        />
      )}
    </div>
  );
}
