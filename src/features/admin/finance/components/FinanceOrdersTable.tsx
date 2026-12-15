import { StatusPill } from '@/features/shops/components/StatusPill';
import { formatDateToMM, formatNGN } from '@/lib/func';

import { isPayoutEligible } from '../lib/financeCalculations';
import type { FinanceOrder } from '../types/finance';

type FinanceOrdersTableProps = {
  orders: FinanceOrder[];
};

export function FinanceOrdersTable({ orders }: FinanceOrdersTableProps) {
  return (
    <div className=" overflow-hidden ">
      <div className="overflow-x-auto hide-scrollbar">
        <table className="helix-table min-w-200">
          <thead>
            <tr>
              <th>Order</th>
              <th>Product</th>
              <th>Buyer</th>
              <th>Qty</th>
              <th>Amount</th>
              <th>Earnings</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center">
                  <h3 className="font-medium text-text">No orders yet</h3>
                  <p className="mt-1 text-sm text-muted">
                    This exporter has no orders to report on.
                  </p>
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const eligible = isPayoutEligible(order);

                return (
                  <tr key={order.id}>
                    <td className="font-mono text-primary whitespace-nowrap">
                      {order.orderNumber}
                    </td>
                    <td className="whitespace-nowrap">{order.product}</td>
                    <td className="text-muted whitespace-nowrap">
                      {order.buyer}
                    </td>
                    <td className="font-mono">{order.quantity}</td>
                    <td className="font-mono whitespace-nowrap">
                      {formatNGN(order.amount)}
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={`font-mono ${
                          eligible ? 'text-primary' : 'text-muted'
                        }`}
                      >
                        {formatNGN(order.exporterEarning)}
                      </span>
                      <span
                        className={`mt-0.5 block text-[10px] ${
                          eligible ? 'text-success' : 'text-muted'
                        }`}
                      >
                        {eligible ? 'Payout eligible' : 'Not eligible'}
                      </span>
                    </td>
                    <td>
                      <StatusPill status={order.status} />
                    </td>
                    <td className="text-muted whitespace-nowrap">
                      {formatDateToMM(order.date)}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
