import { useMemo } from 'react';

import {
  DUMMY_FINANCE_USERS,
  getDummyFinanceUser,
  getDummyVerification,
} from '../data/financeDummy';

const noop = () => {};

/** Lists dummy finance records, filtered by name/email. */
export const useGetFinances = (search = '') => {
  const data = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return DUMMY_FINANCE_USERS;

    return DUMMY_FINANCE_USERS.filter(
      (user) =>
        user.fullName.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query),
    );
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
