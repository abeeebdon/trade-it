'use client';

import CustomSelect, {
  type CustomSelectOption,
} from '@/components/form/CustomSelect';
import { CustomSearchInput } from '@/components/form/CustomSearchInput';

export type ProductStatusFilter = '' | 'Draft' | 'Active' | 'Archived';

const ALL_FILTER = 'all';

const statusFilters: CustomSelectOption[] = [
  { label: 'All', value: ALL_FILTER },
  { label: 'Draft', value: 'Draft' },
  { label: 'Active', value: 'Active' },
  { label: 'Archived', value: 'Archived' },
];

interface AdminProductsToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: ProductStatusFilter;
  onStatusChange: (status: ProductStatusFilter) => void;
  totalRecords: number;
}

export default function AdminProductsToolbar({
  search,
  onSearchChange,
  status,
  onStatusChange,
  totalRecords,
}: AdminProductsToolbarProps) {
  return (
    <div className=" py-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <CustomSearchInput
        className="md:max-w-80"
        value={search}
        onChange={onSearchChange}
        placeholder="Search products..."
      />
      <div className="flex flex-wrap gap-2 items-center">
        <CustomSelect
          className="w-full sm:w-45"
          size="sm"
          placeholder="Status"
          value={status === '' ? ALL_FILTER : status}
          onValueChange={(value) =>
            onStatusChange(
              value === ALL_FILTER ? '' : (value as ProductStatusFilter),
            )
          }
          options={statusFilters}
        />
      </div>
    </div>
  );
}
