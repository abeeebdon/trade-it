'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send } from 'lucide-react';

import BackButton from '@/components/buttons/BackButton';
import PressableBtn from '@/components/buttons/PressableBtn';
import CustomSelect from '@/components/form/CustomSelect';
import { Loading } from '@/components/loading';
import { StatusPill } from '@/features/shops/components/StatusPill';
import { formatDateTime, formatNGN } from '@/lib/func';
import { ALL_FILTER } from '@/lib/orderFilters';

import type { AdminUserResponseType } from '../../types/adminuserTypes';
import type { VerificationDetailsResp } from '../../types/verifications';

import { FinanceAccountStatusPill } from '../components/FinanceAccountStatusPill';
import { FinanceOrdersTable } from '../components/FinanceOrdersTable';
import InitiateFinancePaymentModal from '../components/InitiateFinancePaymentModal';
import { PayoutHistoryTable } from '../components/PayoutHistoryTable';
import { getDummyFinanceOrders } from '../data/financeOrders';
import { getDummyFinancePayouts } from '../data/financePayouts';
import { useGetFinanceDetails } from '../hooks/useFinance';
import {
  buildExporterFinanceOverview,
  calculateSystemPayable,
} from '../lib/financeCalculations';
import { ORDER_STATUS_FILTER_OPTIONS } from '../lib/financeFilters';
import type { FinanceOrderStatus, FinancePayout } from '../types/finance';
import type { FinancePayoutAccount } from '../data/financePayoutAccount';

const FinanceDetailsPage = () => {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');

  const { user, verification, isPending, isError, refetch } =
    useGetFinanceDetails(id);

  if (!id) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        Finance details could not be found. Please check the finance record ID.
        <div className="mt-4 flex justify-center">
          <BackButton title="Back to finance" path="/admin/finance" />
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

  if (isError || !user) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          {isError
            ? 'Failed to load finance details'
            : 'Finance record not found'}
        </p>
        <p className="mt-1 text-sm">
          {isError
            ? 'Something went wrong. Please try again.'
            : 'Please check the finance record ID and try again.'}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {isError && (
            <PressableBtn
              title="Retry"
              handleClick={() => {
                refetch();
              }}
              className="helix-btn-primary"
            />
          )}
          <BackButton title="Back to finance" path="/admin/finance" />
        </div>
      </div>
    );
  }

  return (
    <FinanceDetailsContent
      key={user.id}
      user={user}
      verification={verification}
    />
  );
};

type FinanceDetailsContentProps = {
  user: AdminUserResponseType;
  verification?: VerificationDetailsResp;
};

function FinanceDetailsContent({
  user,
  verification,
}: FinanceDetailsContentProps) {
  const [paymentOpen, setPaymentOpen] = useState(false);
  const [orderStatus, setOrderStatus] = useState<FinanceOrderStatus | ''>('');
  const [orders] = useState(() => getDummyFinanceOrders(user.id));
  const [payouts, setPayouts] = useState<FinancePayout[]>(() =>
    getDummyFinancePayouts(),
  );

  const filteredOrders = useMemo(
    () =>
      orderStatus
        ? orders.filter((order) => order.status === orderStatus)
        : orders,
    [orders, orderStatus],
  );

  const overview = useMemo(
    () => buildExporterFinanceOverview(orders, payouts),
    [orders, payouts],
  );
  const payoutAccount: FinancePayoutAccount = {
    accountName: 'Adeola Farms Export Ltd',
    bankName: 'Anchor Bank',
    accountNumber: '1234567890',
    currency: 'NGN',
  };
  const systemPayable = calculateSystemPayable(
    overview.outstandingPayable,
    overview.pendingPayoutAmount,
  );

  const handlePayoutSuccess = (payout: FinancePayout) => {
    setPayouts((current) => [payout, ...current]);
  };

  const stats = [
    {
      label: 'Total sales',
      value: formatNGN(overview.totalSales),
      hint: 'Excludes refunds',
      accent: true,
    },
    {
      label: 'Total orders',
      value: overview.totalOrders,
      hint: 'All time',
      accent: false,
    },
    {
      label: 'Units sold',
      value: overview.unitsSold,
      hint: 'Excludes refunds',
      accent: false,
    },
    {
      label: 'Total earnings',
      value: formatNGN(overview.totalEarnings),
      hint: 'Exporter earnings',
      accent: false,
    },
    {
      label: 'Total paid',
      value: formatNGN(overview.totalPaid),
      hint: 'Successful payouts',
      accent: false,
    },
    {
      label: 'Outstanding payable',
      value: formatNGN(overview.outstandingPayable),
      hint: 'Delivered orders − paid',
      accent: true,
    },
  ];

  return (
    <main className="w-full">
      <article className="space-y-6">
        <BackButton title="Back to finance" path="/admin/finance" />

        <section className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="helix-h2">{user.fullName || '—'}</h1>
            <p className="mt-1 text-[12px] text-muted">{user.email || '—'}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <FinanceAccountStatusPill suspended={user.isSuspended} />
              {verification && <StatusPill status={verification.status} />}
            </div>
          </div>

          <div className="space-y-1 text-[12px] text-muted sm:text-right">
            <p>
              Joined:{' '}
              <span className="text-text">
                {formatDateTime(user.createdAt)}
              </span>
            </p>

            <PressableBtn
              title="Initiate payment"
              handleClick={() => setPaymentOpen(true)}
              disabled={systemPayable <= 0}
              leftComponent={<Send size={14} />}
              ariaLabel={
                systemPayable <= 0
                  ? 'No payable balance available for this exporter.'
                  : 'Initiate payment'
              }
              className="helix-btn-primary mt-3 text-[12px] px-3.5 py-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
          </div>
        </section>

        <section className="space-y-4">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
            {stats.map((stat) => (
              <div key={stat.label} className="helix-card p-4">
                <p className="helix-label">{stat.label}</p>
                <p
                  className={`mt-1 font-mono text-[15px] font-semibold ${
                    stat.accent ? 'text-primary' : 'text-text'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[10px] text-muted">{stat.hint}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4 my-6">
          <div className="flex flex-wrap justify-between gap-2">
            <div>
              <h2 className=" font-medium text-lg text-text">Orders</h2>
            </div>
            <div className="flex flex-col  gap-2">
              <CustomSelect
                className="w-full sm:max-w-50"
                size="sm"
                placeholder="All delivery statuses"
                value={orderStatus === '' ? ALL_FILTER : orderStatus}
                onValueChange={(value) =>
                  setOrderStatus(
                    value === ALL_FILTER ? '' : (value as FinanceOrderStatus),
                  )
                }
                options={ORDER_STATUS_FILTER_OPTIONS}
              />
              <span className="text-xs text-right">
                {filteredOrders.length} of {orders.length} orders
              </span>
            </div>
          </div>

          <FinanceOrdersTable orders={filteredOrders} />
        </section>

        <section className="space-y-4 mt-10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className=" font-medium capitalize text-text">
                Payout history
              </h2>
            </div>
            <span className="helix-status helix-status-neutral">
              {payouts.length} payments
            </span>
          </div>

          <PayoutHistoryTable payouts={payouts} />
        </section>
      </article>

      {paymentOpen && (
        <InitiateFinancePaymentModal
          financeId={user.id}
          recipientName={user.fullName}
          account={payoutAccount}
          totalEligibleEarnings={overview.eligibleEarnings}
          totalPaid={overview.totalPaid}
          pendingAmount={overview.pendingPayoutAmount}
          outstandingPayable={overview.outstandingPayable}
          onClose={() => setPaymentOpen(false)}
          onSuccess={handlePayoutSuccess}
        />
      )}
    </main>
  );
}

export default FinanceDetailsPage;
