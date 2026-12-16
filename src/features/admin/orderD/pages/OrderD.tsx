'use client';

import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { useGetAdminOrders } from '@/features/admin/hooks/useGetAdminOrders';
import type { AdminOrder } from '@/features/admin/types/orders';
import OrderDSkeleton from '../components/OrderDSkeleton';
import OrderDTable from '../components/OrderDTable';
import { exportOrdersToCsv, normalizeFulfillmentStatus } from '../utils';
import { OrderDFulfillmentFilter } from '../types';
import StatsCard from '@/components/card/StatsCard';

type FulfillmentTab = {
  value: OrderDFulfillmentFilter;
  label: string;
};

const FULFILLMENT_TABS: FulfillmentTab[] = [
  { value: '', label: 'All' },
  { value: 'unfulfilled', label: 'Unfulfilled' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'fulfilled', label: 'Fulfilled' },
  { value: 'delivered', label: 'Delivered' },
];
export default function OrderD() {
  const { data, isPending, isError, refetch } = useGetAdminOrders();

  const [fulfillment, setFulfillment] = useState<OrderDFulfillmentFilter>('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const visibleOrders = useMemo<AdminOrder[]>(() => data?.data ?? [], [data]);

  const filteredOrders = useMemo(
    () =>
      fulfillment
        ? visibleOrders.filter(
            (order) =>
              normalizeFulfillmentStatus(order.fulfillmentStatus) ===
              fulfillment,
          )
        : visibleOrders,
    [visibleOrders, fulfillment],
  );

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id],
    );
  };

  const handleExport = () => {
    if (visibleOrders.length === 0) {
      toast.error('There are no orders to export.');
      return;
    }

    exportOrdersToCsv(visibleOrders);
    toast.success(`Exported ${visibleOrders.length} orders.`);
  };

  return (
    <section className="pb-10">
      <header className="mb-5">
        <h2 className="helix-h2">Orders</h2>
      </header>
      <div className="flex justify-between gap-3 mb-5">
        <div className="flex flex-wrap items-center gap-2">
          {FULFILLMENT_TABS.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setFulfillment(tab.value)}
              className={`px-3 cursor-pointer py-1.5 rounded-full text-[12px] border transition-colors ${
                fulfillment === tab.value
                  ? 'bg-primary text-secondary-foreground border-primary'
                  : 'border-border/40 text-muted hover:border-primary hover:text-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={handleExport}
          className="helix-btn-secondary text-sm"
        >
          Export CSV
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        <StatsCard
          label="Orders"
          value={10}
          size="lg"
          isLoading={isPending}
          className="h-25"
        />
        <StatsCard
          label="Orders Pending"
          value={10}
          className="h-25"
          size="lg"
          isLoading={isPending}
        />
        <StatsCard
          label="Orders Fulfilled"
          value={10}
          className="h-25"
          size="lg"
          isLoading={isPending}
        />
        <StatsCard
          label="Orders Delivered"
          value={10}
          className="h-25"
          size="lg"
          isLoading={isPending}
        />
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-end gap-2 text-[13px] text-muted">
          <span>
            Showing{' '}
            <strong className="text-text">{filteredOrders.length}</strong> of{' '}
            <strong className="text-text">{visibleOrders.length}</strong> orders
          </span>
        </div>

        {isPending ? (
          <OrderDSkeleton />
        ) : isError ? (
          <div className="helix-card p-12 text-center text-muted">
            <p className="text-lg font-medium text-text">
              Failed to load orders
            </p>
            <p className="mt-1 text-sm">
              Something went wrong. Please try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="helix-btn-primary mt-6 inline-flex items-center gap-2"
            >
              Retry
            </button>
          </div>
        ) : (
          <OrderDTable
            orders={filteredOrders}
            selectedIds={selectedIds}
            onToggleSelect={toggleSelect}
            onToggleSelectAll={() => {}}
          />
        )}
      </div>
    </section>
  );
}
