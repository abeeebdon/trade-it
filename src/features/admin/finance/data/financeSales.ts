export type FinanceSaleStatus =
  | 'paid'
  | 'pending'
  | 'fulfilled'
  | 'delivered'
  | 'refunded';

export interface FinanceSale {
  id: string;
  orderNumber: string;
  product: string;
  buyer: string;
  quantity: number;
  amount: number;
  currency: string;
  status: FinanceSaleStatus;
  date: string;
}

export interface FinanceSalesSummary {
  totalRevenue: number;
  totalOrders: number;
  unitsSold: number;
  pendingPayout: number;
}

const DUMMY_SALES: FinanceSale[] = [
  {
    id: 'sale-1',
    orderNumber: 'JMP-10421',
    product: 'Premium Cocoa Beans (50kg)',
    buyer: 'Golden Gate Foods',
    quantity: 24,
    amount: 4320,
    currency: 'USD',
    status: 'delivered',
    date: '2026-11-28',
  },
  {
    id: 'sale-2',
    orderNumber: 'JMP-10405',
    product: 'Raw Cashew Nuts (25kg)',
    buyer: 'Northline Trading Co.',
    quantity: 40,
    amount: 2960,
    currency: 'USD',
    status: 'fulfilled',
    date: '2026-11-21',
  },
  {
    id: 'sale-3',
    orderNumber: 'JMP-10388',
    product: 'Dried Hibiscus Flowers (10kg)',
    buyer: 'Sahara Imports LLC',
    quantity: 60,
    amount: 1800,
    currency: 'USD',
    status: 'paid',
    date: '2026-11-14',
  },
  {
    id: 'sale-4',
    orderNumber: 'JMP-10362',
    product: 'Shea Butter (20kg)',
    buyer: 'Meadow Beauty Supply',
    quantity: 15,
    amount: 1275,
    currency: 'USD',
    status: 'pending',
    date: '2026-11-07',
  },
  {
    id: 'sale-5',
    orderNumber: 'JMP-10341',
    product: 'Sesame Seeds (50kg)',
    buyer: 'Atlas Commodities',
    quantity: 30,
    amount: 3450,
    currency: 'USD',
    status: 'paid',
    date: '2026-10-30',
  },
  {
    id: 'sale-6',
    orderNumber: 'JMP-10312',
    product: 'Ginger Powder (25kg)',
    buyer: 'Green Bridge Retail',
    quantity: 18,
    amount: 990,
    currency: 'USD',
    status: 'refunded',
    date: '2026-10-18',
  },
];

const summarize = (sales: FinanceSale[]): FinanceSalesSummary => ({
  totalRevenue: sales
    .filter((sale) => sale.status !== 'refunded')
    .reduce((sum, sale) => sum + sale.amount, 0),
  totalOrders: sales.length,
  unitsSold: sales
    .filter((sale) => sale.status !== 'refunded')
    .reduce((sum, sale) => sum + sale.quantity, 0),
  pendingPayout: sales
    .filter((sale) => sale.status === 'paid' || sale.status === 'fulfilled')
    .reduce((sum, sale) => sum + sale.amount, 0),
});

/**
 * Temporary sales data for the finance details page until the sales endpoint
 * is wired up. Rows are rotated by finance record id so each record sees a
 * different ordering while the summary stays consistent with the visible rows.
 */
export const getDummyFinanceSales = (financeId?: string | number) => {
  const seed = Number(String(financeId ?? '').replace(/\D/g, '')) || 0;
  const offset = seed % DUMMY_SALES.length;

  const sales = [...DUMMY_SALES.slice(offset), ...DUMMY_SALES.slice(0, offset)];

  return { sales, summary: summarize(sales) };
};
