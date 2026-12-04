'use client';

import { useState } from 'react';
import { toast } from 'sonner';

import Modal from '@/components/ui/Modal';
import { cn } from '@/lib/cn';
import { formatUSD } from '@/lib/func';

import type { FinancePayoutAccount } from '../data/financePayoutAccount';

const maskAccountNumber = (accountNumber: string) =>
  accountNumber.length > 4 ? `•••• ${accountNumber.slice(-4)}` : accountNumber;

const statusClass: Record<FinancePayoutAccount['status'], string> = {
  verified: 'helix-status-ok',
  pending: 'helix-status-warn',
  restricted: 'helix-status-danger',
};

type InitiateFinancePaymentModalProps = {
  recipientName: string;
  account: FinancePayoutAccount;
  onClose: () => void;
};

export default function InitiateFinancePaymentModal({
  recipientName,
  account,
  onClose,
}: InitiateFinancePaymentModalProps) {
  const maxAmount = account.availableBalance;
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fillMaxAmount = () => {
    setAmount(String(maxAmount));
    setError('');
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const value = Number(amount);

    if (!value || value <= 0) {
      setError('Enter an amount greater than zero.');
      return;
    }

    if (value > maxAmount) {
      setError(`Amount cannot exceed ${formatUSD(maxAmount)}.`);
      return;
    }

    setError('');
    setIsSubmitting(true);

    // No payout endpoint yet — simulate the request so the UI flow is complete.
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success(
        `Payment of ${formatUSD(value)} initiated for ${recipientName}.`,
      );
      onClose();
    }, 800);
  };

  return (
    <Modal
      onClose={onClose}
      title={`Initiate payment · ${recipientName}`}
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-lg border border-border bg-bg-soft p-4 text-[12px] text-muted space-y-1">
          <p>
            Paying to <span className="text-text">{account.accountName}</span>
          </p>
          <p>
            {account.bankName} · {account.currency}
          </p>
          <p className="font-mono">
            {maskAccountNumber(account.accountNumber)}
          </p>
          <span
            className={cn('helix-status mt-1', statusClass[account.status])}
          >
            {account.status}
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between gap-3">
            <label className="helix-label" htmlFor="payment-amount">
              Amount ({account.currency})
            </label>

            <button
              type="button"
              onClick={fillMaxAmount}
              disabled={maxAmount <= 0}
              className="text-[11px] font-medium text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50"
            >
              Max: {formatUSD(maxAmount)}
            </button>
          </div>

          <input
            id="payment-amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            value={amount}
            onChange={(event) => {
              setAmount(event.target.value);
              setError('');
            }}
            placeholder="0.00"
            className="helix-input mt-1"
          />

          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </div>

        <p className="text-[11px] text-muted">
          Payments are simulated until the payout endpoint is connected.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="helix-btn-secondary flex-1"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting || maxAmount <= 0}
            className="helix-btn-primary flex-1"
          >
            {isSubmitting ? 'Processing…' : 'Initiate payment'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
