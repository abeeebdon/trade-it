import Link from 'next/link';
import { ArrowRight, Eye } from 'lucide-react';
import { formatCustomerAmount } from '../utils';
import type { ShopifyCustomer } from '../types';
import { SubscriptionPill } from './SubscriptionPill';

export function CustomerMobileCard({
  customer,
}: {
  customer: ShopifyCustomer;
}) {
  return (
    <article className="helix-card p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="min-w-0">
            <h3 className="text-[13px] font-semibold text-text truncate">
              <Link
                href={{
                  pathname: '/admin/customers/details',
                  query: { id: customer.id },
                }}
                className="hover:text-primary hover:underline"
              >
                {customer.displayName
                  ? customer.displayName
                  : `${customer.firstName} ${customer.lastName}`}
              </Link>
            </h3>
            {customer.email && (
              <p className="text-[11px] text-text mt-0.5 truncate">
                {customer.email}
              </p>
            )}
            <p className="text-[11px] text-muted mt-0.5 truncate">
              {customer.city && customer.country
                ? `${customer.city}, ${customer.country}`
                : customer.city || customer.country || '—'}
            </p>
          </div>
        </div>

        <SubscriptionPill customer={customer} />
      </div>

      <div className="flex items-center justify-between border-t border-border/60 pt-3">
        <div>
          <p className="helix-label">Orders</p>
          <p className="font-mono text-[13px] text-text">
            {customer.ordersCount}
          </p>
        </div>

        <div className="text-right">
          <p className="helix-label">Amount spent</p>
          <p className="font-mono text-[13px] font-semibold text-primary">
            {formatCustomerAmount(customer.amountSpent, customer.currencyCode)}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-end gap-2">
        <Link
          href={{
            pathname: '/admin/customers/details',
            query: { id: customer.id },
          }}
          className="text-[12px] flex items-center gap-1 font-medium  transition-colors text-left text-primary"
        >
          View details <ArrowRight />
        </Link>
      </div>
    </article>
  );
}
