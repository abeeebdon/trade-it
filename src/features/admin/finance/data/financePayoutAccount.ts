export type FinancePayoutStatus = 'verified' | 'pending' | 'restricted';

export interface FinancePayoutAccount {
  accountName: string;
  bankName: string;
  accountNumber: string;
  routingNumber: string;
  currency: string;
  status: FinancePayoutStatus;
  availableBalance: number;
  pendingPayout: number;
  lastPayoutAt: string;
}

const BANKS = [
  {
    bankName: 'Zenith Bank',
    accountNumber: '1029384756',
    routingNumber: '057',
  },
  {
    bankName: 'Access Bank',
    accountNumber: '5849302178',
    routingNumber: '044',
  },
  {
    bankName: 'Guaranty Trust Bank',
    accountNumber: '9304857261',
    routingNumber: '058',
  },
];

/**
 * Temporary payout account data for the finance details page until the
 * account endpoint is wired up. Values vary per finance record id.
 */
export const getDummyFinancePayoutAccount = (
  financeId?: string | number,
): FinancePayoutAccount => {
  const seed = Number(String(financeId ?? '').replace(/\D/g, '')) || 0;
  const bank = BANKS[seed % BANKS.length];
  const status: FinancePayoutStatus = seed % 3 === 1 ? 'pending' : 'verified';
  const base = 4400 + (seed % 5) * 450;

  return {
    accountName: 'JompStart Finance Ltd',
    bankName: bank.bankName,
    accountNumber: bank.accountNumber,
    routingNumber: bank.routingNumber,
    currency: 'USD',
    status,
    availableBalance: base,
    pendingPayout: base,
    lastPayoutAt: '2026-11-22T09:30:00Z',
  };
};
