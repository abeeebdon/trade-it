import { Skeleton } from '@/components/ui/skeleton';

const HEADERS = [
  'Order',
  'Delivery',
  'Customer',
  'Product',
  'Qty',
  'Channel',
  'Total',
  'Payment',
  'Fulfillment',
  'Status',
];

const headCell =
  'border-b border-border bg-bg px-3.5 py-2.5 text-left font-mono text-[10px] font-medium tracking-[0.12em] text-muted uppercase whitespace-nowrap';

const cell = 'border-b border-border/50 px-3.5 py-2.5 align-middle';

function OrderDRowSkeleton() {
  return (
    <tr className="animate-pulse">
      {HEADERS.map((header, index) => (
        <td key={header} className={cell}>
          <Skeleton
            className={
              index === 0
                ? 'h-3 w-16 rounded'
                : index === 3
                  ? 'h-3 w-32 rounded'
                  : 'h-3 w-full rounded'
            }
          />
        </td>
      ))}
    </tr>
  );
}

function OrderDCardSkeleton() {
  return (
    <div className="helix-card p-4 animate-pulse">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <Skeleton className="h-4 w-28 rounded" />
          <Skeleton className="h-3 w-36 rounded" />
        </div>
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="mt-4 flex justify-between gap-3">
        <Skeleton className="h-3 w-24 rounded" />
        <Skeleton className="h-3 w-20 rounded" />
      </div>
    </div>
  );
}

export default function OrderDSkeleton() {
  return (
    <>
      <div className="hidden md:block overflow-hidden bg-surface">
        <div className="overflow-x-auto hide-scrollbar">
          <table className="w-full min-w-295 border-collapse text-left">
            <thead>
              <tr>
                {HEADERS.map((header) => (
                  <th key={header} className={headCell}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 6 }).map((_, index) => (
                <OrderDRowSkeleton key={index} />
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="md:hidden space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <OrderDCardSkeleton key={index} />
        ))}
      </div>
    </>
  );
}
