import Link from 'next/link';
import { formatDateToMM, formatUSD } from '@/lib/func';
import type { FinanceRecord } from '../types/finance';
import { FinanceAccountStatusPill } from './FinanceAccountStatusPill';
import { FinanceAccountSetupPill } from './FinanceAccountSetupPill';
import { FinanceRowActions } from './FinanceRowActions';

export function FinanceMobileCard({ record }: { record: FinanceRecord }) {
  return (
    <article className="helix-card p-4 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[13px] font-semibold text-text truncate">
            <Link
              href={{
                pathname: '/admin/finance/details',
                query: { id: record.id },
              }}
              className="hover:text-primary hover:underline"
            >
              {record.fullName || '—'}
            </Link>
          </h3>
          {record.email && (
            <p className="text-[11px] text-text mt-0.5 truncate">
              {record.email}
            </p>
          )}
          <p className="text-[11px] text-muted mt-0.5 truncate">
            {record.roles?.join(', ') || '—'}
          </p>
        </div>

        <FinanceAccountStatusPill suspended={record.isSuspended} />
      </div>

      <div className="grid grid-cols-2 gap-3 border-t border-border/60 pt-3">
        <div>
          <p className="helix-label">Total revenue</p>
          <p className="font-mono text-[13px] text-text">
            {formatUSD(record.totalRevenue)}
          </p>
        </div>

        <div>
          <p className="helix-label">Account status</p>
          <div className="mt-1">
            <FinanceAccountSetupPill status={record.accountStatus} />
          </div>
        </div>

        <div>
          <p className="helix-label">MFA</p>
          <p className="font-mono text-[13px] text-text">
            {record.isMfaEnabled ? 'Enabled' : 'Disabled'}
          </p>
        </div>

        <div>
          <p className="helix-label">Joined</p>
          <p className="font-mono text-[13px] text-text">
            {record.createdAt ? formatDateToMM(record.createdAt) : '—'}
          </p>
        </div>
      </div>

      <FinanceRowActions financeId={record.id} layout="label" />
    </article>
  );
}
