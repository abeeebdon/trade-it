import type { Customer, ShopifyCustomer } from './types';

export const isCustomerSubscribed = (customer: ShopifyCustomer) =>
  customer.emailMarketingConsent === 'SUBSCRIBED';

/** Formats a Shopify amount string using the customer's currency code. */
export const formatCustomerAmount = (
  amount: string | number | null | undefined,
  currencyCode = 'USD',
) => {
  const value = Number(amount) || 0;

  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currencyCode || 'USD',
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 2,
    }).format(value);
  }
};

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
