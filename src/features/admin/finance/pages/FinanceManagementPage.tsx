'use client';

import { useEffect, useState } from 'react';

import { CustomSearchInput } from '@/components/form/CustomSearchInput';
import { useDebounce } from '@/components/debounce/useDebounce';
import { Loading } from '@/components/loading';
import { useHeader } from '@/context/HeaderContext';

import { useGetFinances } from '../hooks/useFinance';
import { FinanceTable } from '../components/FinanceTable';
import { FinanceMobileCard } from '../components/FinanceMobileCard';

const FinanceManagementPage = () => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const { setHeader } = useHeader();

  useEffect(() => {
    setHeader({
      title: 'Finance',
      kicker: 'Admin · Finance',
    });

    return () => setHeader(null);
  }, [setHeader]);

  const {
    data: finances = [],
    isPending,
    isError,
    isFetching,
    refetch,
  } = useGetFinances(debouncedSearch.trim());

  if (isPending) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <Loading />
      </div>
    );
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
      <div className="flex justify-end gap-4">
        <CustomSearchInput
          className="md:max-w-sm"
          value={search}
          onChange={setSearch}
          placeholder="Search finance records"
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
              Try adjusting your search query.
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
