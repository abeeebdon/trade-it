import { cn } from '@/lib/cn';
import { formatUSD } from '@/lib/func';
import type { Customer, EmailSubscription } from '../types';

const headCell =
  'border-b border-border bg-bg px-3.5 py-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase whitespace-nowrap';

const cell =
  'border-b border-border/50 px-3.5 py-2.5 text-[12px] text-text align-middle';

export function SubscriptionPill({
  subscription,
}: {
  subscription: EmailSubscription;
}) {
  const isSubscribed = subscription === 'subscribed';

  return (
    <span
      className={cn(
        'helix-status',
        isSubscribed ? 'helix-status-ok' : 'helix-status-neutral',
      )}
    >
      {isSubscribed ? 'Subscribed' : 'Not subscribed'}
    </span>
  );
}

export function CustomersTable({ customers }: { customers: Customer[] }) {
  return (
    <div className="hidden md:block overflow-hidden rounded-lg border border-border bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className={cn(headCell, 'text-left')}>Customer name</th>
              <th className={cn(headCell, 'text-left')}>Email subscription</th>
              <th className={cn(headCell, 'text-left')}>
                <span className="underline decoration-dotted underline-offset-4">
                  Location
                </span>
              </th>
              <th className={cn(headCell, 'text-right')}>Orders</th>
              <th className={cn(headCell, 'text-right')}>Amount spent</th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3.5 py-16 text-center">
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
                  <td className={cn(cell, 'font-medium whitespace-nowrap')}>
                    {customer.name}
                  </td>
                  <td className={cell}>
                    <SubscriptionPill subscription={customer.subscription} />
                  </td>
                  <td className={cn(cell, 'text-muted')}>
                    {customer.location || '—'}
                  </td>
                  <td className={cn(cell, 'text-right font-mono')}>
                    {customer.orders}
                  </td>
                  <td
                    className={cn(
                      cell,
                      'text-right font-mono text-primary whitespace-nowrap',
                    )}
                  >
                    {formatUSD(customer.amountSpent)}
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

export function CustomerMobileCard({ customer }: { customer: Customer }) {
  return (
    <article className="helix-card p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="min-w-0">
            <h3 className="text-[13px] font-semibold text-text truncate">
              {customer.name}
            </h3>
            <p className="text-[11px] text-muted mt-0.5 truncate">
              {customer.location || '—'}
            </p>
          </div>
        </div>

        <SubscriptionPill subscription={customer.subscription} />
      </div>

      <div className="flex items-center justify-between border-t border-border/60 pt-3">
        <div>
          <p className="helix-label">Orders</p>
          <p className="font-mono text-[13px] text-text">{customer.orders}</p>
        </div>

        <div className="text-right">
          <p className="helix-label">Amount spent</p>
          <p className="font-mono text-[13px] font-semibold text-primary">
            {formatUSD(customer.amountSpent)}
          </p>
        </div>
      </div>
    </article>
  );
}
