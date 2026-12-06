/**
 * Shared finance types for the admin exporter payout screens.
 *
 * The order's delivery status, the buyer's payment status and the exporter
 * payout status are intentionally modelled as three separate concepts:
 * - `FinanceOrder.status` tracks fulfilment/delivery and drives payout eligibility.
 * - `FinanceOrder.paymentStatus` is what the buyer paid — informational only.
 * - `FinancePayout.status` tracks the payout to the exporter.
 */

import type { AdminUserResponseType } from '../../types/adminuserTypes';

/** A finance list row: the exporter account plus revenue derived from orders. */
export interface FinanceRecord extends AdminUserResponseType {
  /** Total sales across non-refunded orders. */
  totalRevenue: number;
}

export type FinanceOrderStatus =
  | 'pending'
  | 'paid'
  | 'fulfilled'
  | 'delivered'
  | 'refunded';

export type FinanceOrderPaymentStatus = 'pending' | 'paid' | 'refunded';

export type FinancePayoutStatus = 'pending' | 'successful' | 'failed';

export interface FinanceOrder {
  id: string;
  orderNumber: string;
  product: string;
  buyer: string;
  quantity: number;
  /** Gross order value (what the buyer paid). */
  amount: number;
  currency: string;
  /** Fulfilment/delivery status — the only input for payout eligibility. */
  status: FinanceOrderStatus;
  /** Buyer payment status — must never be used as the exporter payout status. */
  paymentStatus: FinanceOrderPaymentStatus;
  /** Exporter earnings for this order, as returned by the backend. */
  exporterEarning: number;
  date: string;
  deliveredAt?: string | null;
}

export interface FinancePayout {
  id: string;
  reference: string;
  amount: number;
  currency: string;
  status: FinancePayoutStatus;
  /** When the payout was initiated. */
  createdAt: string;
  method?: string;
}

export interface FinanceOrdersSummary {
  /** Total value of the exporter's orders (refunded orders excluded). */
  totalSales: number;
  totalOrders: number;
  /** Total quantity sold (refunded orders excluded). */
  unitsSold: number;
  /** Sum of the exporter's earnings across non-refunded orders. */
  totalEarnings: number;
  /** Exporter earnings on delivered orders only — the payout basis. */
  eligibleEarnings: number;
}

export interface FinancePayoutSummary {
  totalEligibleEarnings: number;
  /** Sum of successful payouts only. */
  totalPaid: number;
  /** Payouts that were initiated but have not settled yet. */
  pendingAmount: number;
  /** Eligible earnings minus successful payouts. */
  outstandingPayable: number;
}

export interface ExporterFinanceOverview extends FinanceOrdersSummary {
  totalPaid: number;
  pendingPayoutAmount: number;
  outstandingPayable: number;
}

export interface InitiatePayoutInput {
  financeId: string | number;
  amount: number;
  currency: string;
  /** Optional idempotency key so the backend can reject duplicate submissions. */
  idempotencyKey?: string;
}
