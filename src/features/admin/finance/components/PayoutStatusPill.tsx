import { cn } from '@/lib/cn';

import type { FinancePayoutStatus } from '../types/finance';

const STATUS_STYLES: Record<FinancePayoutStatus, string> = {
  pending: 'helix-status-warn',
  successful: 'helix-status-ok',
  failed: 'helix-status-danger',
};

const STATUS_LABELS: Record<FinancePayoutStatus, string> = {
  pending: 'Pending',
  successful: 'Successful',
  failed: 'Failed',
};

export function PayoutStatusPill({ status }: { status: FinancePayoutStatus }) {
  return (
    <span className={cn('helix-status', STATUS_STYLES[status])}>
      {STATUS_LABELS[status]}
    </span>
  );
}
