'use client';

import Link from 'next/link';
import { Truck } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatDateToMM, formatUSD } from '@/lib/func';
import { formatStatusLabel } from '@/features/admin/orderD/utils';
import type { AdminOrder } from '@/features/admin/types/orders';
import PaymentPill from './PaymentPill';
import FulfillmentPill from './FulfillmentPill';

type OrderDMobileCardProps = {
  order: AdminOrder;
  selected: boolean;
  onToggleSelect: (id: string) => void;
};

export default function OrderDMobileCard({
  order,
  selected,
}: OrderDMobileCardProps) {
  const id = String(order.id);

  return (
    <article
      className={cn(
        'rounded-lg border border-border bg-surface p-3.5',
        selected && 'bg-primary/5',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-2.5">
          <div className="min-w-0">
            <Link
              href={{ pathname: '/admin/orders/details', query: { id } }}
              className="block truncate font-mono text-[12px] text-primary hover:underline"
            >
              #{order.orderNumber}
            </Link>
            <p className="mt-0.5 truncate text-[13px] font-medium text-text">
              {order.productName}
            </p>
            <p className="truncate font-mono text-[10px] text-muted">
              {order.variantTitle || order.sku || order.category}
            </p>
          </div>
        </div>

        <span className="shrink-0 rounded-full border border-border/60 px-2 py-0.5 text-[9px] uppercase tracking-wider text-muted">
          {formatStatusLabel(order.status)}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
        <div className="min-w-0">
          <p className="text-[9px] uppercase tracking-widest text-muted">
            Customer
          </p>
          <p className="truncate text-[11px] text-text">{order.shipTo}</p>
          {order.email && (
            <p className="truncate text-[10px] text-muted">{order.email}</p>
          )}
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest text-muted">
            Delivery date
          </p>
          <p className="text-[11px] text-text">
            {formatDateToMM(order.deliveryDate)}
          </p>
          <p className="text-[10px] capitalize text-muted">
            {formatStatusLabel(order.orderType)}
          </p>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest text-muted">Qty</p>
          <p className="font-mono text-[11px] text-text">{order.quantity}</p>
        </div>
        <div>
          <p className="text-[9px] uppercase tracking-widest text-muted">
            Total
          </p>
          <p className="font-mono text-[12px] font-semibold text-primary">
            {formatUSD(order.totalAmount ?? order.amount ?? 0)}
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-border/50 pt-2.5">
        <PaymentPill status={order.paymentStatus} />
        <FulfillmentPill status={order.fulfillmentStatus} />
        {(order.trackingNumber || order.courierName) && (
          <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-muted">
            <Truck size={12} className="text-secondary" />
            {order.courierName || order.trackingNumber}
          </span>
        )}
      </div>
    </article>
  );
}
