import { ALL_FILTER } from '@/lib/orderFilters';

import type { FinanceAccountSetupStatus } from '../types/finance';

/** Human labels for the payout account provisioning states. */
export const ACCOUNT_SETUP_LABELS: Record<FinanceAccountSetupStatus, string> = {
  created: 'Created',
  pending: 'Pending',
  failed: 'Failed',
};

export type FinanceFilterOption = {
  label: string;
  value: string;
};

/** Dropdown options for the account status filter (includes the "all" sentinel). */
export const ACCOUNT_STATUS_FILTER_OPTIONS: FinanceFilterOption[] = [
  { label: 'All statuses', value: ALL_FILTER },
  ...(Object.keys(ACCOUNT_SETUP_LABELS) as FinanceAccountSetupStatus[]).map(
    (status) => ({
      value: status,
      label: ACCOUNT_SETUP_LABELS[status],
    }),
  ),
];
