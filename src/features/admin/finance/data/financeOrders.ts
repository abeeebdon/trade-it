import type { FinanceOrder } from '../types/finance';

/**
 * Dummy orders until the finance orders endpoint is wired up.
 *
 * `exporterEarning` mirrors the value the backend is expected to return —
 * the UI never calculates commissions or percentages itself.
 */
const DUMMY_ORDERS: FinanceOrder[] = [
  {
    id: 'order-1',
    orderNumber: 'JMP-10421',
    product: 'Premium Cocoa Beans (50kg)',
    buyer: 'Golden Gate Foods',
    quantity: 24,
    amount: 4320,
    currency: 'USD',
    status: 'delivered',
    paymentStatus: 'paid',
    exporterEarning: 3888,
    date: '2026-11-28',
    deliveredAt: '2026-11-28T15:40:00Z',
  },
  {
    id: 'order-2',
    orderNumber: 'JMP-10405',
    product: 'Raw Cashew Nuts (25kg)',
    buyer: 'Northline Trading Co.',
    quantity: 40,
    amount: 2960,
    currency: 'USD',
    status: 'delivered',
    paymentStatus: 'paid',
    exporterEarning: 2664,
    date: '2026-11-21',
    deliveredAt: '2026-11-21T11:05:00Z',
  },
  {
    id: 'order-3',
    orderNumber: 'JMP-10388',
    product: 'Dried Hibiscus Flowers (10kg)',
    buyer: 'Sahara Imports LLC',
    quantity: 60,
    amount: 1800,
    currency: 'USD',
    status: 'delivered',
    paymentStatus: 'paid',
    exporterEarning: 1620,
    date: '2026-11-14',
    deliveredAt: '2026-11-14T09:20:00Z',
  },
  {
    id: 'order-4',
    orderNumber: 'JMP-10362',
    product: 'Shea Butter (20kg)',
    buyer: 'Meadow Beauty Supply',
    quantity: 15,
    amount: 1275,
    currency: 'USD',
    status: 'fulfilled',
    paymentStatus: 'paid',
    exporterEarning: 1147.5,
    date: '2026-11-07',
    deliveredAt: null,
  },
  {
    id: 'order-5',
    orderNumber: 'JMP-10341',
    product: 'Sesame Seeds (50kg)',
    buyer: 'Atlas Commodities',
    quantity: 30,
    amount: 3450,
    currency: 'USD',
    status: 'paid',
    paymentStatus: 'paid',
    exporterEarning: 3105,
    date: '2026-10-30',
    deliveredAt: null,
  },
  {
    id: 'order-6',
    orderNumber: 'JMP-10312',
    product: 'Ginger Powder (25kg)',
    buyer: 'Green Bridge Retail',
    quantity: 18,
    amount: 990,
    currency: 'USD',
    status: 'refunded',
    paymentStatus: 'refunded',
    exporterEarning: 0,
    date: '2026-10-18',
    deliveredAt: null,
  },
  {
    id: 'order-7',
    orderNumber: 'JMP-10287',
    product: 'Cassava Starch (25kg)',
    buyer: 'Horn of Africa Foods',
    quantity: 22,
    amount: 1540,
    currency: 'USD',
    status: 'pending',
    paymentStatus: 'pending',
    exporterEarning: 1386,
    date: '2026-10-09',
    deliveredAt: null,
  },
  {
    id: 'order-8',
    orderNumber: 'JMP-10254',
    product: 'Groundnut Oil (20L)',
    buyer: 'Cedar Lane Grocers',
    quantity: 12,
    amount: 2160,
    currency: 'USD',
    status: 'delivered',
    paymentStatus: 'paid',
    exporterEarning: 1944,
    date: '2026-09-27',
    deliveredAt: '2026-09-27T17:15:00Z',
  },
];

/**
 * Temporary order data for the finance details page. Rows are rotated by
 * finance record id so each exporter sees a different ordering while the
 * summary totals stay consistent with the visible rows.
 */
export const getDummyFinanceOrders = (
  financeId?: string | number,
): FinanceOrder[] => {
  const seed = Number(String(financeId ?? '').replace(/\D/g, '')) || 0;
  const offset = seed % DUMMY_ORDERS.length;

  return [...DUMMY_ORDERS.slice(offset), ...DUMMY_ORDERS.slice(0, offset)].map(
    (order) => ({ ...order }),
  );
};
