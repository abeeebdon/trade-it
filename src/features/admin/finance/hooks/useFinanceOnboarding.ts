'use client';

import { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';

import { getDummyFinanceOnboarding } from '../data/financeOnboarding';
import { retriggerAccountCreation } from '../services/retriggerAccountCreation';
import type { FinanceAnchorAccounts } from '../types/finance';

/**
 * Loads the exporter onboarding payload for a finance record and exposes the
 * account-creation re-trigger. Data is dummy-backed until the admin endpoint
 * is available.
 */
export const useFinanceOnboarding = (financeId?: string | null) => {
  const key = String(financeId ?? '');

  // Latest anchor accounts per finance id after an admin re-trigger.
  const [overrides, setOverrides] = useState<
    Record<string, FinanceAnchorAccounts>
  >({});
  const [isRetriggering, setIsRetriggering] = useState(false);

  const base = useMemo(() => getDummyFinanceOnboarding(financeId), [financeId]);

  const details = useMemo(() => {
    if (!base) return undefined;

    const anchorAccounts = overrides[key] ?? base.anchorAccounts;

    return {
      ...base,
      anchorAccounts,
      user: { ...base.user, accountStatus: anchorAccounts.status },
    };
  }, [base, overrides, key]);

  const retrigger = useCallback(async () => {
    if (!financeId || isRetriggering) return;

    setIsRetriggering(true);

    try {
      const anchorAccounts = await retriggerAccountCreation(financeId);

      setOverrides((previous) => ({ ...previous, [key]: anchorAccounts }));

      toast.success('Account creation re-triggered');
      return anchorAccounts;
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Unable to re-trigger account creation',
      );
      return undefined;
    } finally {
      setIsRetriggering(false);
    }
  }, [financeId, isRetriggering, key]);

  return {
    details,
    isPending: false,
    isError: false,
    isRetriggering,
    retrigger,
  };
};
