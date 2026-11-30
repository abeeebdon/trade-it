'use client';

import Link from 'next/link';
import { cn } from '@/lib/cn';
import { formatDateToMM, formatUSD, sliceLastTen } from '@/lib/func';
import { formatStatusLabel } from '@/features/admin/orderD/utils';
import type { AdminOrder } from '@/features/admin/types/orders';
import PaymentPill from './PaymentPill';
import FulfillmentPill from './FulfillmentPill';
import OrderDMobileCard from './OrderDMobileCard';

type OrderDTableProps = {
  orders: AdminOrder[];
  selectedIds: string[];
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
};

const headCell =
  'border-b border-border bg-bg px-3.5 py-2.5 text-left font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase whitespace-nowrap';

const cell =
  'border-b border-border/50 px-3.5 py-2.5 text-[12px] text-text align-middle';

export default function OrderDTable({
  orders,
  selectedIds,
  onToggleSelect,
}: OrderDTableProps) {
  return (
    <>
      <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-295 border-collapse text-left">
            <thead>
              <tr>
                <th className={headCell}>Order</th>
                <th className={headCell}>Delivery Date</th>
                <th className={headCell}>Customer</th>
                <th className={headCell}>Product</th>
                <th className={headCell}>Qty</th>
                <th className={headCell}>Channel</th>
                <th className={headCell}>Total</th>
                <th className={headCell}>Payment status</th>
                <th className={headCell}>Fulfillment status</th>
                <th className={headCell}>Tracking</th>
                <th className={headCell}>Status</th>
              </tr>
            </thead>

            <tbody className="[&_tr:last-child_td]:border-b-0">
              {orders.map((order) => {
                const id = String(order.id);
                const selected = selectedIds.includes(id);

                return (
                  <tr
                    key={order.id}
                    className={cn(
                      'transition-colors hover:bg-primary/5',
                      selected && 'bg-primary/5',
                    )}
                  >
                    <td
                      className={cn(
                        cell,
                        'font-mono text-[12px] text-primary whitespace-nowrap',
                      )}
                    >
                      <Link
                        href={{
                          pathname: '/admin/orders/details',
                          query: { id },
                        }}
                        className="hover:underline"
                      >
                        #{sliceLastTen(order.orderNumber)}
                      </Link>
                    </td>

                    <td
                      className={cn(
                        cell,
                        'text-[12px] text-muted whitespace-nowrap',
                      )}
                    >
                      {formatDateToMM(order.deliveryDate)}
                    </td>

                    <td className={cn(cell, 'whitespace-nowrap')}>
                      <p className="text-text">{order.shipTo}</p>
                      {order.email && (
                        <p className="text-[10px] text-muted">{order.email}</p>
                      )}
                    </td>

                    <td className={cell}>
                      <p className="text-text truncate max-w-56">
                        {order.productName.length > 15
                          ? order.productName.slice(0, 15) + '...'
                          : order.productName}
                      </p>
                      <p className="text-[10px] text-muted font-mono truncate max-w-56">
                        {order.variantTitle || order.sku || order.category}
                      </p>
                    </td>

                    <td className={cn(cell, 'font-mono whitespace-nowrap')}>
                      {order.quantity}
                    </td>

                    <td className={cn(cell, 'whitespace-nowrap')}>
                      <span className="rounded border border-border/60 bg-bg-soft px-2 py-0.5 text-[10px] text-muted capitalize">
                        {formatStatusLabel(order.orderType)}
                      </span>
                    </td>

                    <td
                      className={cn(
                        cell,
                        'font-mono text-primary whitespace-nowrap',
                      )}
                    >
                      {formatUSD(order.totalAmount ?? order.amount ?? 0)}
                    </td>

                    <td className={cell}>
                      <PaymentPill
                        status={
                          order.paymentStatus.toLowerCase() == 'paid'
                            ? 'paid'
                            : 'unpaid'
                        }
                      />
                    </td>

                    <td className={cell}>
                      <FulfillmentPill status={order.fulfillmentStatus} />
                    </td>

                    <td className={cn(cell, 'text-[12px] whitespace-nowrap')}>
                      {order.trackingNumber || order.courierName ? (
                        <span className="inline-flex items-center gap-1.5 text-muted">
                          {order.courierName || order.trackingNumber}
                          {order.courierName && order.trackingNumber && (
                            <span className="font-mono text-[10px]">
                              · {order.trackingNumber}
                            </span>
                          )}
                        </span>
                      ) : (
                        <span className="text-muted">—</span>
                      )}
                    </td>

                    <td className={cn(cell, 'whitespace-nowrap')}>
                      <span className="rounded-full border border-border/60 px-2 py-0.5 text-[10px] uppercase tracking-wider text-muted">
                        {formatStatusLabel(order.status)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-3">
        {orders.map((order) => (
          <OrderDMobileCard
            key={order.id}
            order={order}
            selected={selectedIds.includes(String(order.id))}
            onToggleSelect={onToggleSelect}
          />
        ))}
      </div>

      {orders.length === 0 && (
        <div className="rounded-lg border border-border bg-surface px-4 py-10 text-center text-sm text-muted">
          No orders match the current filters.
        </div>
      )}
    </>
  );
}
