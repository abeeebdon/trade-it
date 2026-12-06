import { useMemo } from 'react';

import type { AdminUserResponseType } from '../../types/adminuserTypes';
import {
  DUMMY_FINANCE_USERS,
  getDummyFinanceUser,
  getDummyVerification,
} from '../data/financeDummy';
import { getDummyFinanceOrders } from '../data/financeOrders';
import { summarizeOrders } from '../lib/financeCalculations';
import type { FinanceRecord } from '../types/finance';

const noop = () => {};

/** Attaches the exporter's total revenue (non-refunded sales) for the table. */
const withRevenue = (user: AdminUserResponseType): FinanceRecord => ({
  ...user,
  totalRevenue: summarizeOrders(getDummyFinanceOrders(user.id)).totalSales,
});

/** Lists dummy finance records, filtered by name/email. */
export const useGetFinances = (search = '') => {
  const data = useMemo<FinanceRecord[]>(() => {
    const query = search.trim().toLowerCase();

    const matches = query
      ? DUMMY_FINANCE_USERS.filter(
          (user) =>
            user.fullName.toLowerCase().includes(query) ||
            user.email.toLowerCase().includes(query),
        )
      : DUMMY_FINANCE_USERS;

    return matches.map(withRevenue);
  }, [search]);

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
