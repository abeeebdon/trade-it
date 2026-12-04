'use client';

import { useSearchParams } from 'next/navigation';

import BackButton from '@/components/buttons/BackButton';
import { Loading } from '@/components/loading';
import DetailSection from '@/components/custom/DetailSection';
import DetailField from '@/components/custom/DetailField';
import { formatDateTime } from '@/lib/func';

import { useGetShopifyCustomerById } from '../hooks/useGetShopifyCustomers';
import { SubscriptionPill } from '../components/SubscriptionPill';
import { formatCustomerAmount } from '../utils';

const CustomerDetailsPage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const {
    data: customer,
    isPending,
    isError,
    refetch,
  } = useGetShopifyCustomerById(id);

  if (!id) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        Customer details could not be found. Please check the customer ID.
        <div className="mt-4 flex justify-center">
          <BackButton title="Back to customers" path="/admin/customers" />
        </div>
      </div>
    );
  }

  if (isPending) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (isError || !customer) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          {isError ? 'Failed to load customer details' : 'Customer not found'}
        </p>
        <p className="mt-1 text-sm">
          {isError
            ? 'Something went wrong. Please try again.'
            : 'Please check the customer ID and try again.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {isError && (
            <button
              type="button"
              onClick={() => refetch()}
              className="helix-btn-primary"
            >
              Retry
            </button>
          )}
          <BackButton title="Back to customers" path="/admin/customers" />
        </div>
      </div>
    );
  }

  const name =
    customer.displayName ||
    [customer.firstName, customer.lastName].filter(Boolean).join(' ') ||
    '—';

  const location =
    [customer.city, customer.province, customer.country]
      .filter(Boolean)
      .join(', ') || '—';

  return (
    <main className="w-full">
      <article className="space-y-6">
        <BackButton title="Back to customers" path="/admin/customers" />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="helix-h2">{name}</h1>
            <p className="mt-1 text-[12px] text-muted">
              {customer.email || '—'}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <SubscriptionPill customer={customer} />
            </div>
          </div>

          <div className="space-y-1 text-[12px] text-muted sm:text-right">
            <p>
              Created:{' '}
              <span className="text-text">
                {formatDateTime(customer.createdAt)}
              </span>
            </p>
          </div>
        </section>

        <DetailSection title="Customer information">
          <DetailField label="Full name" value={name} accent />
          <DetailField label="Email" value={customer.email} />
          <DetailField label="Phone number" value={customer.phone} />
          <DetailField
            label="Email marketing consent"
            value={<SubscriptionPill customer={customer} />}
          />
          <DetailField label="Customer ID" value={customer.id} mono />
          <DetailField
            label="Created at"
            value={formatDateTime(customer.createdAt)}
          />
        </DetailSection>

        <DetailSection title="Location">
          <DetailField label="City" value={customer.city} />
          <DetailField label="Province / State" value={customer.province} />
          <DetailField label="Country" value={customer.country} />
          <div className="sm:col-span-2 lg:col-span-3">
            <DetailField label="Full location" value={location} />
          </div>
        </DetailSection>

        <DetailSection title="Activity">
          <DetailField label="Orders" value={customer.ordersCount} mono />
          <DetailField
            label="Amount spent"
            value={formatCustomerAmount(
              customer.amountSpent,
              customer.currencyCode,
            )}
            mono
            accent
          />
          <DetailField label="Currency" value={customer.currencyCode} mono />
        </DetailSection>

        <DetailSection title="Note">
          <div className="sm:col-span-2 lg:col-span-3">
            <DetailField label="Customer note" value={customer.note} />
          </div>
        </DetailSection>
      </article>
    </main>
  );
};

export default CustomerDetailsPage;
