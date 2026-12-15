import Link from 'next/link';
import { Eye } from 'lucide-react';
import { cn } from '@/lib/cn';
import { formatCustomerAmount } from '../utils';
import type { ShopifyCustomer } from '../types';
import { SubscriptionPill } from './SubscriptionPill';

const headCell =
  'border-b border-border bg-bg px-3.5 py-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase whitespace-nowrap';

const cell =
  'border-b border-border/50 px-3.5 py-2.5 text-[12px] text-text align-middle';

export function CustomersTable({
  customers,
}: {
  customers: ShopifyCustomer[];
}) {
  return (
    <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={cn(headCell, 'text-left')}>Customer name</th>
              <th className={cn(headCell, 'text-left')}>Email Address</th>
              <th className={cn(headCell, 'text-left')}>Email subscription</th>
              <th className={cn(headCell, 'text-left')}>
                <span className="underline decoration-dotted underline-offset-4">
                  Location
                </span>
              </th>
              <th className={cn(headCell, 'text-left')}>Phone number</th>
              <th className={cn(headCell, 'text-right')}>Orders</th>
              <th className={cn(headCell, 'text-right')}>Amount spent</th>
              <th className={cn(headCell, 'text-right')}>Action</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-3.5 py-16 text-center">
                  <h3 className="font-medium text-text">No customers found</h3>
                  <p className="mt-1 text-sm text-muted">
                    Try adjusting your segment or search query.
                  </p>
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="transition-colors hover:bg-primary/5"
                >
                  <td className={cn(cell, 'whitespace-nowrap')}>
                    <Link
                      href={{
                        pathname: '/admin/customers/details',
                        query: { id: customer.id },
                      }}
                      className="block font-medium hover:text-primary hover:underline"
                    >
                      {customer.displayName
                        ? customer.displayName
                        : `${customer.firstName} ${customer.lastName}`}
                    </Link>
                  </td>

                  <td className={cn(cell, 'whitespace-nowrap')}>
                    {customer.email && (
                      <span className="block text-[11px] text-muted">
                        {customer.email}
                      </span>
                    )}
                  </td>
                  <td className={cell}>
                    <SubscriptionPill customer={customer} />
                  </td>
                  <td className={cn(cell, 'text-muted')}>
                    {customer.city && customer.country
                      ? `${customer.city}, ${customer.country}`
                      : customer.city || customer.country || '—'}{' '}
                  </td>
                  <td className={cn(cell, 'text-muted whitespace-nowrap')}>
                    {customer.phone || '—'}
                  </td>
                  <td className={cn(cell, 'text-right font-mono')}>
                    {customer.ordersCount}
                  </td>
                  <td
                    className={cn(
                      cell,
                      'text-right font-mono text-primary whitespace-nowrap',
                    )}
                  >
                    {formatCustomerAmount(
                      customer.amountSpent,
                      customer.currencyCode,
                    )}
                  </td>
                  <td className={cn(cell, 'text-right')}>
                    <Link
                      href={{
                        pathname: '/admin/customers/details',
                        query: { id: customer.id },
                      }}
                      aria-label="View customer details"
                      title="View details"
                      className="inline-flex items-center justify-center rounded p-1 text-muted transition-colors hover:text-primary"
                    >
                      <Eye size={16} />
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
