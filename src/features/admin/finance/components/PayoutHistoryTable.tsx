import { formatDateTime, formatUSD } from '@/lib/func';

import type { FinancePayout } from '../types/finance';
import { PayoutStatusPill } from './PayoutStatusPill';

type PayoutHistoryTableProps = {
  payouts: FinancePayout[];
};

export function PayoutHistoryTable({ payouts }: PayoutHistoryTableProps) {
  if (payouts.length === 0) {
    return (
      <div className="helix-card p-10 text-center">
        <h3 className="font-medium text-text">No payouts yet</h3>
        <p className="mt-1 text-sm text-muted">
          Payments to this exporter will appear here once initiated.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Mobile */}
      <div className="space-y-3 md:hidden">
        {payouts.map((payout) => (
          <article key={payout.id} className="helix-card p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[12px] text-primary break-all">
                  {payout.reference}
                </p>
                <p className="mt-0.5 text-[11px] text-muted">
                  {formatDateTime(payout.createdAt)}
                </p>
              </div>
              <PayoutStatusPill status={payout.status} />
            </div>

            <div className="flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-[11px] text-muted">Amount</span>
              <span className="font-mono text-[13px] font-semibold text-text">
                {formatUSD(payout.amount)}
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Desktop */}
      <div className="hidden md:block helix-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="helix-table">
            <thead>
              <tr>
                <th>Payment reference</th>
                <th>Amount</th>
                <th>Payment date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout) => (
                <tr key={payout.id}>
                  <td className="font-mono text-primary whitespace-nowrap">
                    {payout.reference}
                  </td>
                  <td className="font-mono whitespace-nowrap">
                    {formatUSD(payout.amount)}
                  </td>
                  <td className="text-muted whitespace-nowrap">
                    {formatDateTime(payout.createdAt)}
                  </td>
                  <td>
                    <PayoutStatusPill status={payout.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
