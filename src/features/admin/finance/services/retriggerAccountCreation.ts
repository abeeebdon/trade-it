import { retriggerDummyAccountCreation } from '../data/financeOnboarding';
import type { FinanceAnchorAccounts } from '../types/finance';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock account-creation re-trigger.
 *
 * Replace the body with the real admin endpoint (e.g. a POST to
 * `/v1/ExporterOnboarding/accounts/retrigger`) when it becomes available. The
 * contract stays the same: it receives the finance record id and resolves with
 * the updated anchor accounts.
 */
export const retriggerAccountCreation = async (
  financeId: string | number,
): Promise<FinanceAnchorAccounts> => {
  await delay(1100);

  return retriggerDummyAccountCreation(financeId);
};
