import type { FinancePayout, InitiatePayoutInput } from '../types/finance';

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let referenceSequence = 0;

/** Generates a reference the backend will eventually supply. */
export const buildPayoutReference = () => {
  referenceSequence += 1;
  const suffix = String(Date.now()).slice(-5);

  return `PY-${new Date().getFullYear()}-${suffix}${referenceSequence}`;
};

/**
 * Mock payout initiation.
 *
 * Replace the body of this function with the real API call (e.g. a POST to
 * `/admin/finance/payouts`) when the payout endpoint becomes available. The
 * component contract stays the same: it receives a validated amount and
 * resolves with the created payout record.
 */
export const initiateExporterPayout = async (
  input: InitiatePayoutInput,
): Promise<FinancePayout> => {
  await delay(900);

  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    throw new Error('Invalid payout amount.');
  }

  // Mock payouts settle immediately. A real endpoint may return `pending`
  // instead — summaries are derived from status, so the UI needs no changes.
  return {
    id: `payout-${Date.now()}`,
    reference: buildPayoutReference(),
    amount: Math.round(input.amount * 100) / 100,
    currency: input.currency,
    status: 'successful',
    createdAt: new Date().toISOString(),
    method: 'Bank transfer',
  };
};
