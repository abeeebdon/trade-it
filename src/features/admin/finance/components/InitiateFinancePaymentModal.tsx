'use client';

import { useRef, useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { toast } from 'sonner';

import Modal from '@/components/ui/Modal';
import { cn } from '@/lib/cn';
import { formatUSD } from '@/lib/func';

import {
  calculateSystemPayable,
  validatePayoutAmount,
} from '../lib/financeCalculations';
import { initiateExporterPayout } from '../services/initiatePayout';
import type { FinancePayout } from '../types/finance';
import type { FinancePayoutAccount } from '../data/financePayoutAccount';
import { PayoutStatusPill } from './PayoutStatusPill';

const maskAccountNumber = (accountNumber: string) =>
  accountNumber.length > 4 ? `•••• ${accountNumber.slice(-4)}` : accountNumber;

const accountStatusClass: Record<FinancePayoutAccount['status'], string> = {
  verified: 'helix-status-ok',
  pending: 'helix-status-warn',
  restricted: 'helix-status-danger',
};

type Step = 'form' | 'review' | 'success';

type InitiateFinancePaymentModalProps = {
  financeId: string | number;
  recipientName: string;
  account: FinancePayoutAccount;
  totalEligibleEarnings: number;
  totalPaid: number;
  pendingAmount: number;
  outstandingPayable: number;
  onClose: () => void;
  onSuccess: (payout: FinancePayout) => void;
};

export default function InitiateFinancePaymentModal({
  financeId,
  recipientName,
  account,
  totalEligibleEarnings,
  totalPaid,
  pendingAmount,
  outstandingPayable,
  onClose,
  onSuccess,
}: InitiateFinancePaymentModalProps) {
  const systemPayable = calculateSystemPayable(
    outstandingPayable,
    pendingAmount,
  );

  const [step, setStep] = useState<Step>('form');
  const [amount, setAmount] = useState(() =>
    systemPayable > 0 ? systemPayable.toFixed(2) : '',
  );
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createdPayout, setCreatedPayout] = useState<FinancePayout | null>(
    null,
  );
  // Guards against duplicate submissions even before state updates flush.
  const submittingRef = useRef(false);

  const amountValue = Number(amount);
  const isFullPayment =
    systemPayable > 0 && amountValue >= systemPayable - 0.001;

  const handleClose = () => {
    if (!isSubmitting) onClose();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    const validationError = validatePayoutAmount(amountValue, systemPayable);

    if (validationError) {
      setError(validationError);
      setStep('form');
      return;
    }

    setError('');

    // First submit: move to the review screen so the admin can confirm.
    if (step === 'form') {
      setStep('review');
      return;
    }

    if (submittingRef.current) return;

    submittingRef.current = true;
    setIsSubmitting(true);

    try {
      const payout = await initiateExporterPayout({
        financeId,
        amount: amountValue,
        currency: account.currency,
        idempotencyKey: `finance-${financeId}-${amountValue}-${Date.now()}`,
      });

      setCreatedPayout(payout);
      setStep('success');
      onSuccess(payout);
      toast.success(
        `Payment of ${formatUSD(payout.amount)} initiated for ${recipientName}.`,
      );
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : 'Payment could not be initiated. Please try again.';

      setError(message);
      setStep('form');
      toast.error(message);
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (step === 'success' && createdPayout) {
    return (
      <Modal onClose={onClose} title="Payment initiated" maxWidth="max-w-md">
        <div className="space-y-4 text-center">
          <CheckCircle2 size={44} className="mx-auto text-success" />

          <div>
            <p className="font-mono text-xl font-semibold text-text">
              {formatUSD(createdPayout.amount)}
            </p>
            <p className="mt-1 text-[12px] text-muted">
              Payment to {recipientName} has been initiated.
            </p>
          </div>

          <div className="space-y-2 rounded-lg border border-border bg-bg-soft p-4 text-left text-[12px]">
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted">Reference</span>
              <span className="font-mono text-text">
                {createdPayout.reference}
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted">Status</span>
              <PayoutStatusPill status={createdPayout.status} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-muted">Method</span>
              <span className="text-text">
                {createdPayout.method ?? 'Bank transfer'}
              </span>
            </div>
          </div>

          <p className="text-[11px] text-muted">
            The payout history and outstanding balance have been updated.
          </p>

          <button
            type="button"
            onClick={onClose}
            className="helix-btn-primary w-full"
          >
            Done
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal
      onClose={handleClose}
      title={`Initiate payment · ${recipientName}`}
      maxWidth="max-w-lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1 rounded-lg border border-border bg-bg-soft p-4 text-[12px] text-muted">
          <p>
            Paying to <span className="text-text">{account.accountName}</span>
          </p>
          <p>
            {account.bankName} · {account.currency} ·{' '}
            <span className="font-mono">
              {maskAccountNumber(account.accountNumber)}
            </span>
          </p>
          <span
            className={cn(
              'helix-status mt-1',
              accountStatusClass[account.status],
            )}
          >
            {account.status}
          </span>
        </div>

        <div className="space-y-2 rounded-lg border border-border p-4 text-[12px]">
          <SummaryRow
            label="Total eligible earnings"
            value={formatUSD(totalEligibleEarnings)}
          />
          <SummaryRow label="Previously paid" value={formatUSD(totalPaid)} />
          {pendingAmount > 0 && (
            <SummaryRow
              label="Pending payouts"
              value={formatUSD(pendingAmount)}
              muted
            />
          )}
          <SummaryRow
            label="Outstanding balance"
            value={formatUSD(outstandingPayable)}
          />
          <div className="flex items-center justify-between gap-3 border-t border-border pt-2">
            <span className="text-muted">System-calculated payable</span>
            <span className="font-mono font-semibold text-primary">
              {formatUSD(systemPayable)}
            </span>
          </div>
        </div>

        {error && (
          <div className="rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-500">
            {error}
          </div>
        )}

        {step === 'form' ? (
          <div>
            <div className="flex items-center justify-between gap-3">
              <label className="helix-label" htmlFor="payment-amount">
                Amount ({account.currency})
              </label>

              <button
                type="button"
                onClick={() => {
                  setAmount(systemPayable.toFixed(2));
                  setError('');
                }}
                disabled={systemPayable <= 0}
                className="text-[11px] font-medium text-primary hover:underline disabled:cursor-not-allowed disabled:opacity-50"
              >
                Pay full: {formatUSD(systemPayable)}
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

            <p className="mt-1 text-[11px] text-muted">
              Max {formatUSD(systemPayable)} · partial payments are allowed.
            </p>
          </div>
        ) : (
          <div className="space-y-1 rounded-lg border border-primary/40 bg-primary/5 p-4">
            <p className="helix-label">You are about to pay</p>
            <p className="font-mono text-2xl font-semibold text-primary">
              {formatUSD(amountValue)}
            </p>
            <p className="text-[11px] text-muted">
              {isFullPayment ? 'Full payment' : 'Partial payment'} ·{' '}
              {account.bankName} {maskAccountNumber(account.accountNumber)}
            </p>
          </div>
        )}

        <p className="text-[11px] text-muted">
          Payments are simulated until the payout endpoint is connected.
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {step === 'form' ? (
            <>
              <button
                type="button"
                onClick={handleClose}
                disabled={isSubmitting}
                className="helix-btn-secondary flex-1"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting || systemPayable <= 0}
                className="helix-btn-primary flex-1"
              >
                Review payment
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setStep('form')}
                disabled={isSubmitting}
                className="helix-btn-secondary flex-1"
              >
                Back
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="helix-btn-primary inline-flex flex-1 items-center justify-center gap-2"
              >
                <Send size={14} />
                {isSubmitting ? 'Processing…' : 'Approve & initiate'}
              </button>
            </>
          )}
        </div>
      </form>
    </Modal>
  );
}

function SummaryRow({
  label,
  value,
  muted = false,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-muted">{label}</span>
      <span className={cn('font-mono', muted ? 'text-muted' : 'text-text')}>
        {value}
      </span>
    </div>
  );
}
