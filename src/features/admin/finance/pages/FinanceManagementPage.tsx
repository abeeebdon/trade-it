'use client';

import { useState } from 'react';

import StatsCard from '@/components/card/StatsCard';
import { CustomSearchInput } from '@/components/form/CustomSearchInput';
import CustomSelect from '@/components/form/CustomSelect';
import { useDebounce } from '@/components/debounce/useDebounce';
import { PageLoading } from '@/components/loading';
import { ALL_FILTER } from '@/lib/orderFilters';

import { useGetFinances } from '../hooks/useFinance';
import { FinanceTable } from '../components/FinanceTable';
import { FinanceMobileCard } from '../components/FinanceMobileCard';
import {
  ACCOUNT_STATUS_FILTER_OPTIONS,
  STATUS_FILTER_OPTIONS,
} from '../lib/financeFilters';
import type { FinanceAccountSetupStatus } from '../types/finance';

const FinanceManagementPage = () => {
  const [search, setSearch] = useState('');
  const [accountStatus, setAccountStatus] = useState<
    FinanceAccountSetupStatus | ''
  >('');
  const debouncedSearch = useDebounce(search, 500);

  const {
    data: finances = [],
    isPending,
    isError,
    isFetching,
    refetch,
  } = useGetFinances(debouncedSearch.trim(), accountStatus);

  if (isPending) {
    return <PageLoading />;
  }

  if (isError) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          Failed to load finance records
        </p>
        <p className="mt-1 text-sm">Something went wrong. Please try again.</p>
        <button
          type="button"
          onClick={() => refetch()}
          className="helix-btn-primary mt-6 inline-flex items-center gap-2"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <main className="space-y-5">
      <header className="mb-5">
        <h2 className="helix-h2">Finance</h2>
      </header>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CustomSearchInput
          className="md:max-w-sm"
          value={search}
          onChange={setSearch}
          placeholder="Search finance records"
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CustomSelect
            className="w-full sm:max-w-45"
            placeholder="Account statuses"
            value={accountStatus === '' ? ALL_FILTER : accountStatus}
            onValueChange={(value) =>
              setAccountStatus(
                value === ALL_FILTER
                  ? ''
                  : (value as FinanceAccountSetupStatus),
              )
            }
            options={ACCOUNT_STATUS_FILTER_OPTIONS}
          />
          <CustomSelect
            className="w-full sm:max-w-45"
            placeholder="All statuses"
            value={accountStatus === '' ? ALL_FILTER : accountStatus}
            onValueChange={(value) =>
              setAccountStatus(
                value === ALL_FILTER
                  ? ''
                  : (value as FinanceAccountSetupStatus),
              )
            }
            options={STATUS_FILTER_OPTIONS}
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        <StatsCard
          label="Total exporters"
          value={finances.length.toLocaleString()}
          size="lg"
        />
        <StatsCard
          label="Account created"
          value={finances
            .filter((record) => record.accountStatus === 'created')
            .length.toLocaleString()}
          accent
          size="lg"
        />
        <StatsCard
          label="Account pending"
          value={finances
            .filter((record) => record.accountStatus === 'pending')
            .length.toLocaleString()}
          size="lg"
        />
        <StatsCard
          label="Account failed"
          value={finances
            .filter((record) => record.accountStatus === 'failed')
            .length.toLocaleString()}
          size="lg"
        />
        <StatsCard
          label="Suspended"
          value={finances
            .filter((record) => record.isSuspended)
            .length.toLocaleString()}
          size="lg"
        />
      </div>

      <div
        className={
          isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'
        }
      >
        {finances.length === 0 ? (
          <div className="helix-card p-10 text-center">
            <h3 className="font-medium text-text">No finance records found</h3>
            <p className="mt-1 text-sm text-muted">
              Try adjusting your search query or account status filter.
            </p>
          </div>
        ) : (
          <>
            <FinanceTable records={finances} />

            <div className="md:hidden space-y-3">
              {finances.map((record) => (
                <FinanceMobileCard key={record.id} record={record} />
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
};

export default FinanceManagementPage;
