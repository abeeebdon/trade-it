'use client';

import { useMemo, useState } from 'react';

import { CustomSearchInput } from '@/components/form/CustomSearchInput';
import { useDebounce } from '@/components/debounce/useDebounce';
import { PageLoading } from '@/components/loading';

import { ComplianceMobileCard } from '../components/ComplianceMobileCard';
import { ComplianceTable } from '../components/ComplianceTable';
import { useGetAdminComplianceExporters } from '../hooks/useAdminCompliance';

const ComplianceManagementPage = () => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const {
    data: exporters = [],
    isPending,
    isError,
    isFetching,
    refetch,
  } = useGetAdminComplianceExporters();

  const filteredExporters = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    if (!query) return exporters;

    return exporters.filter(
      (exporter) =>
        exporter.businessName.toLowerCase().includes(query) ||
        exporter.email.toLowerCase().includes(query),
    );
  }, [exporters, debouncedSearch]);

  return (
    <main className="space-y-5">
      <header>
        <h2 className="helix-h2">Compliance Management</h2>
      </header>
      <div className="flex justify-end gap-4">
        <CustomSearchInput
          className="md:max-w-sm"
          value={search}
          onChange={setSearch}
          placeholder="Search exporters"
        />
      </div>
      {isPending ? (
        <PageLoading />
      ) : isError ? (
        <div className="helix-card p-12 text-center text-muted">
          <p className="text-lg font-medium text-text">
            Failed to load compliance records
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
        <div
          className={
            isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'
          }
        >
          {filteredExporters.length === 0 ? (
            <div className="helix-card p-10 text-center">
              <h3 className="font-medium text-text">No exporters found</h3>
              <p className="mt-1 text-sm text-muted">
                Try adjusting your search query.
              </p>
            </div>
          ) : (
            <>
              <ComplianceTable exporters={filteredExporters} />

              <div className="md:hidden space-y-3">
                {filteredExporters.map((exporter) => (
                  <ComplianceMobileCard
                    key={String(exporter.id)}
                    exporter={exporter}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
};

export default ComplianceManagementPage;
