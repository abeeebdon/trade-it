'use client';

import { useMemo, useState } from 'react';

import { CustomSearchInput } from '@/components/form/CustomSearchInput';
import { useDebounce } from '@/components/debounce/useDebounce';
import { CUSTOMERS } from '../data/customers';
import {
  CustomerMobileCard,
  CustomersTable,
} from '../components/CustomersTable';

const CustomerManagementPage = () => {
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);

  const customers = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();

    if (!query) return CUSTOMERS;

    return CUSTOMERS.filter(
      (customer) =>
        customer.name.toLowerCase().includes(query) ||
        customer.location.toLowerCase().includes(query),
    );
  }, [debouncedSearch]);

  return (
    <main className="space-y-5">
      <CustomSearchInput
        className="md:max-w-md"
        value={search}
        onChange={setSearch}
        placeholder="Search customers"
      />

      <CustomersTable customers={customers} />

      <div className="md:hidden space-y-3">
        {customers.length === 0 ? (
          <div className="helix-card p-10 text-center">
            <h3 className="font-medium text-text">No customers found</h3>
            <p className="mt-1 text-sm text-muted">
              Try adjusting your search query.
            </p>
          </div>
        ) : (
          customers.map((customer) => (
            <CustomerMobileCard key={customer.id} customer={customer} />
          ))
        )}
      </div>
    </main>
  );
};

export default CustomerManagementPage;
