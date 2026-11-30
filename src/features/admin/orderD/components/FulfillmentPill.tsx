'use client';

import { Check, Circle } from 'lucide-react';
import {
  FULFILLED_STATUSES,
  formatStatusLabel,
} from '@/features/admin/orderD/utils';

type FulfillmentPillProps = {
  status?: string | null;
};

export default function FulfillmentPill({ status }: FulfillmentPillProps) {
  const fulfilled = FULFILLED_STATUSES.includes((status ?? '').toLowerCase());

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] whitespace-nowrap capitalize ${
        fulfilled
          ? 'border-border bg-bg-soft text-muted'
          : 'border-primary/40 bg-primary/15 text-primary'
      }`}
    >
      {fulfilled ? (
        <Check size={11} />
      ) : (
        <Circle size={9} fill="currentColor" />
      )}
      {formatStatusLabel(status ?? 'unfulfilled')}
    </span>
  );
}
