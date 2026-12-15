import { ALL_FILTER } from '@/lib/orderFilters';

import type {
  FinanceAccountSetupStatus,
  FinanceOrderStatus,
} from '../types/finance';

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
  { label: 'Account statuses', value: ALL_FILTER },
  ...(Object.keys(ACCOUNT_SETUP_LABELS) as FinanceAccountSetupStatus[]).map(
    (status) => ({
      value: status,
      label: ACCOUNT_SETUP_LABELS[status],
    }),
  ),
];
/** Dropdown options for the account status filter (includes the "all" sentinel). */
export const STATUS_FILTER_OPTIONS: FinanceFilterOption[] = [
  { label: 'All statuses', value: ALL_FILTER },
  ...(Object.keys(ACCOUNT_SETUP_LABELS) as FinanceAccountSetupStatus[]).map(
    (status) => ({
      value: status,
      label: ACCOUNT_SETUP_LABELS[status],
    }),
  ),
];

/** Human labels for order delivery statuses. */
const ORDER_STATUS_LABELS: Record<FinanceOrderStatus, string> = {
  pending: 'Pending',
  paid: 'Paid',
  fulfilled: 'Fulfilled',
  delivered: 'Delivered',
  refunded: 'Refunded',
};

/** Dropdown options for the order delivery status filter. */
export const ORDER_STATUS_FILTER_OPTIONS: FinanceFilterOption[] = [
  { label: 'All delivery statuses', value: ALL_FILTER },
  ...(Object.keys(ORDER_STATUS_LABELS) as FinanceOrderStatus[]).map(
    (status) => ({
      value: status,
      label: ORDER_STATUS_LABELS[status],
    }),
  ),
];
