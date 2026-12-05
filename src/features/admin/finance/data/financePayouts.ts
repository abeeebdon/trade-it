import type { FinancePayout } from '../types/finance';

/**
 * Dummy payout history until the payout endpoint is wired up.
 *
 * Contains one successful pair, one pending and one failed payout so the
 * history, badges and outstanding calculation can be exercised end to end.
 */
const DUMMY_PAYOUTS: FinancePayout[] = [
  {
    id: 'payout-1',
    reference: 'PY-2026-10482',
    amount: 2500,
    currency: 'USD',
    status: 'successful',
    createdAt: '2026-10-31T10:12:00Z',
    method: 'Bank transfer',
  },
  {
    id: 'payout-2',
    reference: 'PY-2026-10611',
    amount: 5000,
    currency: 'USD',
    status: 'successful',
    createdAt: '2026-11-18T14:05:00Z',
    method: 'Bank transfer',
  },
  {
    id: 'payout-3',
    reference: 'PY-2026-10704',
    amount: 1000,
    currency: 'USD',
    status: 'pending',
    createdAt: '2026-11-29T09:40:00Z',
    method: 'Bank transfer',
  },
  {
    id: 'payout-4',
    reference: 'PY-2026-10721',
    amount: 800,
    currency: 'USD',
    status: 'failed',
    createdAt: '2026-11-30T16:20:00Z',
    method: 'Bank transfer',
  },
];

/** Newest first — matches how the history table renders the rows. */
export const getDummyFinancePayouts = (): FinancePayout[] =>
  [...DUMMY_PAYOUTS].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
