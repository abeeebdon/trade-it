'use client';

import { useState } from 'react';

import { CustomSearchInput } from '@/components/form/CustomSearchInput';
import { useDebounce } from '@/components/debounce/useDebounce';
import SelectDropDown from '@/components/SelectDropDown';
import { PageLoading } from '@/components/loading';

import { useGetShopifyCustomers } from '../hooks/useGetShopifyCustomers';
import { CustomersTable } from '../components/CustomersTable';
import { CustomerMobileCard } from '../components/CustomerMobileCard';

const DEFAULT_PAGE_SIZE = 10;

const CustomerManagementPage = () => {
  const [search, setSearch] = useState('');
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);

  const debouncedSearch = useDebounce(search, 500);

  const { data, isPending, isError, isFetching, refetch } =
    useGetShopifyCustomers({
      pageSize,
      search: debouncedSearch.trim(),
    });

  const customers = data?.data.customers ?? [];

  const handleSearchChange = (value: string) => {
    setSearch(value);
  };

  const handlePageSizeChange = (value: number) => {
    setPageSize(value);
  };

  if (isPending) {
    return <PageLoading />;
  }

  if (isError) {
    return (
      <div className="helix-card p-12 text-center text-muted">
        <p className="text-lg font-medium text-text">
          Failed to load customers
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
        <h2 className="helix-h2">Customers</h2>
      </header>
      <div className="flex  justify-end gap-4">
        <CustomSearchInput
          className="md:max-w-sm"
          value={search}
          onChange={handleSearchChange}
          placeholder="Search customers"
        />
      </div>

      <div
        className={
          isFetching ? 'opacity-60 transition-opacity' : 'transition-opacity'
        }
      >
        {customers.length === 0 ? (
          <div className="helix-card p-10 text-center">
            <h3 className="font-medium text-text">No customers found</h3>
            <p className="mt-1 text-sm text-muted">
              Try adjusting your search query.
            </p>
          </div>
        ) : (
          <>
            <CustomersTable customers={customers} />

            <div className="md:hidden space-y-3">
              {customers.map((customer) => (
                <CustomerMobileCard key={customer.id} customer={customer} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex  items-center justify-end gap-4 ">
        <SelectDropDown pageNum={pageSize} setPageNum={handlePageSizeChange} />
      </div>
    </main>
  );
};

export default CustomerManagementPage;
