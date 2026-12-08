import type {
  FinanceAccountSetupStatus,
  FinanceAnchorAccounts,
  FinanceOnboardingDetails,
  FinanceUser,
} from '../types/finance';
import { getDummyFinanceUser, getDummyVerification } from './financeDummy';

type RetriggerState = {
  status: FinanceAccountSetupStatus;
  attempts: number;
  lastAttemptAt: string;
};

/** In-memory record of admin re-triggers so the page reflects the latest state. */
const retriggerStore = new Map<string, RetriggerState>();

const ANCHOR_MESSAGES: Record<FinanceAccountSetupStatus, string> = {
  created: 'Virtual accounts provisioned successfully by the banking partner.',
  pending: 'Account creation is being processed by the banking partner.',
  failed:
    'Account creation failed at the banking partner. Re-trigger to try again.',
};

const STEPS = ['Personal details', 'Business profile', 'Accounts details'];

const buildAnchorAccounts = (user: FinanceUser): FinanceAnchorAccounts => {
  const override = retriggerStore.get(String(user.id));
  const status = override?.status ?? user.accountStatus;
  const seed = Number(String(user.id).replace(/\D/g, '')) || 0;

  return {
    isActive: status === 'created',
    message: ANCHOR_MESSAGES[status],
    ngnVirtualAccount: status === 'created' ? `9${seed}041${seed % 10}7` : null,
    usdVirtualAccount:
      status === 'created' ? `5${seed + 11}882${seed % 10}3` : null,
    status,
    attempts: override?.attempts ?? 1,
    lastAttemptAt: override?.lastAttemptAt ?? user.createdAt,
  };
};

/**
 * Temporary onboarding payload for the admin finance onboarding page until the
 * admin onboarding endpoint is wired up. Values vary per finance record id.
 */
export const getDummyFinanceOnboarding = (
  financeId?: string | number | null,
): FinanceOnboardingDetails | undefined => {
  const user = getDummyFinanceUser(financeId);
  if (!user) return undefined;

  const verification = getDummyVerification(user);
  const anchorAccounts = buildAnchorAccounts(user);

  return {
    user,
    verification,
    anchorAccounts,
    activeStep: anchorAccounts.isActive
      ? 'Accounts details'
      : 'Business profile',
    steps: STEPS,
    title: 'Exporter onboarding',
    subtitle: 'Review onboarding details and manage account provisioning.',
  };
};

/**
 * Mock account-creation re-trigger. Records the attempt and moves the account
 * back to `pending`, mirroring what the real banking partner call would do.
 */
export const retriggerDummyAccountCreation = (
  financeId: string | number,
): FinanceAnchorAccounts => {
  const user = getDummyFinanceUser(financeId);
  if (!user) throw new Error('Finance record not found.');

  const previous = retriggerStore.get(String(user.id));
  const attempts = (previous?.attempts ?? 1) + 1;

  retriggerStore.set(String(user.id), {
    status: 'pending',
    attempts,
    lastAttemptAt: new Date().toISOString(),
  });

  return buildAnchorAccounts(user);
};
