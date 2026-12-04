import { cn } from '@/lib/cn';
import { isCustomerSubscribed } from '../utils';
import type { ShopifyCustomer } from '../types';

export function SubscriptionPill({ customer }: { customer: ShopifyCustomer }) {
  const isSubscribed = isCustomerSubscribed(customer);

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
