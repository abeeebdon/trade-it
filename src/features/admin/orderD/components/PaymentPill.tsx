'use client';

import { formatStatusLabel } from '@/features/admin/orderD/utils';

type PaymentPillProps = {
  status?: string | null;
};

export default function PaymentPill({ status }: PaymentPillProps) {
  const value = (status ?? '').toLowerCase();
  const dot =
    value === 'paid'
      ? 'bg-success'
      : value === 'refunded' || value === 'failed'
        ? 'bg-danger'
        : 'bg-primary';

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-2.5 py-0.5 text-[10px] text-text whitespace-nowrap capitalize">
      <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
      {formatStatusLabel(status)}
    </span>
  );
}
