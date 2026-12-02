import type { Customer } from './types';

const CSV_HEADER = [
  'Customer name',
  'Email subscription',
  'Location',
  'Orders',
  'Amount spent',
];

const escapeCsvValue = (value: string | number) =>
  `"${String(value).replace(/"/g, '""')}"`;

/** Downloads the given customers as a CSV file. */
export const exportCustomersToCsv = (customers: Customer[]) => {
  const rows = customers.map((customer) => [
    customer.name,
    customer.subscription === 'subscribed' ? 'Subscribed' : 'Not subscribed',
    customer.location,
    customer.orders,
    customer.amountSpent.toFixed(2),
  ]);

  const csv = [CSV_HEADER, ...rows]
    .map((row) => row.map(escapeCsvValue).join(','))
    .join('\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = 'customers.csv';
  link.click();

  URL.revokeObjectURL(url);
};
