import { cn } from '@/lib/cn';

import { ACCOUNT_SETUP_LABELS } from '../lib/financeFilters';
import type { FinanceAccountSetupStatus } from '../types/finance';

const STATUS_STYLES: Record<FinanceAccountSetupStatus, string> = {
  created: 'helix-status-ok',
  pending: 'helix-status-warn',
  failed: 'helix-status-danger',
};

/** Payout account provisioning state (created / pending / failed). */
export function FinanceAccountSetupPill({
  status,
}: {
  status: FinanceAccountSetupStatus;
}) {
  return (
    <span className={cn('helix-status', STATUS_STYLES[status])}>
      {ACCOUNT_SETUP_LABELS[status]}
    </span>
  );
}
