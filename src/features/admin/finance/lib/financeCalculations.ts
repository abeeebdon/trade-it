import { formatUSD } from '@/lib/func';

import type {
  ExporterFinanceOverview,
  FinanceOrder,
  FinanceOrdersSummary,
  FinancePayout,
  FinancePayoutSummary,
} from '../types/finance';

/** Only delivered orders qualify for a payout. */
export const PAYOUT_ELIGIBLE_ORDER_STATUS = 'delivered' as const;

/** Money helper so repeated additions don't leak floating point noise. */
export const roundCurrency = (value: number) =>
  Math.round((value + Number.EPSILON) * 100) / 100;

export const isPayoutEligible = (order: FinanceOrder) =>
  order.status === PAYOUT_ELIGIBLE_ORDER_STATUS;

const sumBy = <T>(items: T[], pick: (item: T) => number) =>
  items.reduce((total, item) => total + pick(item), 0);

/**
 * Sales/turnover summary. Refunded orders are excluded from money totals but
 * still count towards the order count shown in the table.
 */
export const summarizeOrders = (
  orders: FinanceOrder[],
): FinanceOrdersSummary => {
  const billableOrders = orders.filter((order) => order.status !== 'refunded');

  return {
    totalSales: roundCurrency(sumBy(billableOrders, (order) => order.amount)),
    totalOrders: orders.length,
    unitsSold: sumBy(billableOrders, (order) => order.quantity),
    totalEarnings: roundCurrency(
      sumBy(billableOrders, (order) => order.exporterEarning),
    ),
    eligibleEarnings: roundCurrency(
      sumBy(orders.filter(isPayoutEligible), (order) => order.exporterEarning),
    ),
  };
};

/**
 * Payout summary. Only successful payouts reduce the outstanding balance;
 * pending and failed payouts stay visible in history without affecting it.
 */
export const summarizePayouts = (
  payouts: FinancePayout[],
  totalEligibleEarnings: number,
): FinancePayoutSummary => {
  const eligible = roundCurrency(totalEligibleEarnings);
  const totalPaid = roundCurrency(
    sumBy(
      payouts.filter((payout) => payout.status === 'successful'),
      (payout) => payout.amount,
    ),
  );
  const pendingAmount = roundCurrency(
    sumBy(
      payouts.filter((payout) => payout.status === 'pending'),
      (payout) => payout.amount,
    ),
  );

  return {
    totalEligibleEarnings: eligible,
    totalPaid,
    pendingAmount,
    outstandingPayable: Math.max(0, roundCurrency(eligible - totalPaid)),
  };
};

/** Single object powering the summary cards and the payout modal. */
export const buildExporterFinanceOverview = (
  orders: FinanceOrder[],
  payouts: FinancePayout[],
): ExporterFinanceOverview => {
  const ordersSummary = summarizeOrders(orders);
  const payoutSummary = summarizePayouts(
    payouts,
    ordersSummary.eligibleEarnings,
  );

  return {
    ...ordersSummary,
    totalPaid: payoutSummary.totalPaid,
    pendingPayoutAmount: payoutSummary.pendingAmount,
    outstandingPayable: payoutSummary.outstandingPayable,
  };
};

/**
 * What the admin can pay right now. Pending payouts are reserved so the same
 * balance cannot be released twice while a payment is still settling.
 */
export const calculateSystemPayable = (
  outstandingPayable: number,
  pendingAmount = 0,
) => Math.max(0, roundCurrency(outstandingPayable - pendingAmount));

/** Returns a validation message, or `null` when the amount is valid. */
export const validatePayoutAmount = (
  amount: number,
  maxPayable: number,
): string | null => {
  if (!Number.isFinite(amount) || amount <= 0) {
    return 'Enter an amount greater than zero.';
  }

  if (maxPayable <= 0) {
    return 'There is no outstanding balance available to pay out.';
  }

  if (amount > maxPayable) {
    return `Amount cannot exceed the outstanding balance of ${formatUSD(maxPayable)}.`;
  }

  return null;
};
