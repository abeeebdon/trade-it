import { useMemo } from 'react';

import {
  DUMMY_FINANCE_USERS,
  getDummyFinanceUser,
  getDummyVerification,
} from '../data/financeDummy';
import { getDummyFinanceOrders } from '../data/financeOrders';
import { summarizeOrders } from '../lib/financeCalculations';
import type {
  FinanceAccountSetupStatus,
  FinanceRecord,
  FinanceUser,
} from '../types/finance';

const noop = () => {};

/** Attaches the exporter's total revenue (non-refunded sales) for the table. */
const withRevenue = (user: FinanceUser): FinanceRecord => ({
  ...user,
  totalRevenue: summarizeOrders(getDummyFinanceOrders(user.id)).totalSales,
});

/** Lists dummy finance records, filtered by name/email and account status. */
export const useGetFinances = (
  search = '',
  accountStatus: FinanceAccountSetupStatus | '' = '',
) => {
  const data = useMemo<FinanceRecord[]>(() => {
    const query = search.trim().toLowerCase();

    const matches = DUMMY_FINANCE_USERS.filter((user) => {
      if (accountStatus && user.accountStatus !== accountStatus) return false;
      if (!query) return true;

      return (
        user.fullName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    });

    return matches.map(withRevenue);
  }, [search, accountStatus]);

  return {
    data,
    isPending: false,
    isError: false,
    isFetching: false,
    refetch: noop,
  };
};

/** Loads a dummy finance record plus its business details. */
export const useGetFinanceDetails = (userId?: string | null) => {
  const user = useMemo(() => getDummyFinanceUser(userId), [userId]);

  const verification = useMemo(
    () => (user ? getDummyVerification(user) : undefined),
    [user],
  );

  return {
    user,
    verification,
    isPending: false,
    isVerificationPending: false,
    isError: false,
    refetch: noop,
  };
};
